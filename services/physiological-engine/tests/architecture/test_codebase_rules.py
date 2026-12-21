from pathlib import Path
import json
import re

REPO_ROOT = Path(__file__).resolve().parents[4]
SKIP_PARTS = {".venv", "node_modules", ".next", "__pycache__", ".git", ".worktrees"}
EXTENSIONS = {".py", ".ts", ".tsx", ".mjs"}


def _iter_source_files():
    for path in REPO_ROOT.rglob("*"):
        if not path.is_file() or path.suffix not in EXTENSIONS:
            continue
        if any(part in SKIP_PARTS for part in path.parts):
            continue
        yield path


def test_all_source_files_respect_120_line_ceiling() -> None:
    violations: list[str] = []
    for path in _iter_source_files():
        lines = path.read_text(encoding="utf-8", errors="ignore").splitlines()
        if len(lines) > 120:
            rel = path.relative_to(REPO_ROOT)
            violations.append(f"{rel} ({len(lines)} lines)")
    assert violations == [], f"Files exceeding 120 lines: {violations}"


def test_typescript_files_contain_no_any_types() -> None:
    pattern = re.compile(r"(:\s*any\b|\bas\s+any\b)")
    violations: list[str] = []
    for path in _iter_source_files():
        if path.suffix not in {".ts", ".tsx"}:
            continue
        text = path.read_text(encoding="utf-8", errors="ignore")
        if pattern.search(text):
            violations.append(str(path.relative_to(REPO_ROOT)))
    assert violations == [], f"TypeScript 'any' violations: {violations}"


def test_presentation_components_never_call_fetch_directly() -> None:
    pattern = re.compile(r"\bfetch\s*\(")
    violations: list[str] = []
    for path in _iter_source_files():
        if path.suffix not in {".ts", ".tsx"} or "presentation" not in path.parts:
            continue
        text = path.read_text(encoding="utf-8", errors="ignore")
        if pattern.search(text):
            violations.append(str(path.relative_to(REPO_ROOT)))
    assert violations == [], f"Direct fetch() in presentation/: {violations}"


def test_design_system_tokens_and_tabular_nums_present() -> None:
    globals_css = (REPO_ROOT / "apps" / "web" / "src" / "app" / "globals.css").read_text(encoding="utf-8")
    for theme in ("GLASS", "NIGHT", "KINETIC", "EDITORIAL", "CALM"):
        assert f"[data-theme='{theme}']" in globals_css, f"Missing theme block: {theme}"
    assert "--bt-xray: #0d99ff;" in globals_css.lower(), "Missing --bt-xray Blueprint token"
    assert "font-variant-numeric: tabular-nums;" in globals_css, "Missing tabular-nums in .font-mono-tech"


def test_v3_routes_and_portfolio_manifest_valid() -> None:
    app_dir = REPO_ROOT / "apps" / "web" / "src" / "app"
    required = [
        "page.tsx",
        "app/page.tsx",
        "login/page.tsx",
        "signup/page.tsx",
        "reset-password/page.tsx",
        "onboarding/page.tsx",
        "showcase/page.tsx",
        "opengraph-image.tsx",
        "robots.ts",
        "sitemap.ts",
    ]
    missing = [rel for rel in required if not (app_dir / rel).is_file()]
    assert missing == [], f"Missing v3 routes: {missing}"
    assert (REPO_ROOT / "vercel.json").is_file(), "Missing vercel.json"
    assert (REPO_ROOT / ".env.example").is_file(), "Missing .env.example"
    manifest_path = REPO_ROOT / "apps" / "web" / "public" / "portfolio-manifest.json"
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    for key in ("id", "title", "tagline", "category", "stack", "highlights", "demoUrl", "screenshots"):
        assert key in manifest, f"Manifest missing key: {key}"
    for shot in manifest["screenshots"]:
        shot_file = REPO_ROOT / "apps" / "web" / "public" / shot["src"].lstrip("/")
        assert shot_file.is_file(), f"Missing screenshot referenced in manifest: {shot['src']}"
    playlist = manifest.get("playlist", [])
    assert len(playlist) == 4, "Manifest must declare the 4-episode Playlist BioTwin"
    assert [ep["anchor"] for ep in playlist] == ["#os", "#twin3d", "#xray", "#letter"]
    pl_tsx = (REPO_ROOT / "apps" / "web" / "src" / "modules" / "showcase" / "presentation" / "organisms" / "ShowcasePlaylistSection.tsx").read_text(encoding="utf-8")
    for anchor in ('id="os"', 'id="twin3d"', 'id="xray"', 'id="letter"'):
        assert anchor in pl_tsx, f"Showcase missing playlist anchor: {anchor}"
    vercel_cfg = json.loads((REPO_ROOT / "vercel.json").read_text(encoding="utf-8"))
    header_sources = {h["source"] for h in vercel_cfg.get("headers", [])}
    assert "/portfolio-manifest.json" in header_sources, "Missing CORS header rule for /portfolio-manifest.json"
    main_py = (REPO_ROOT / "services" / "physiological-engine" / "src" / "interfaces" / "api" / "rest" / "v1" / "main.py").read_text(encoding="utf-8")
    assert 'allow_origins=["*"]' not in main_py, "FastAPI CORS must not hardcode wildcard origins"


def test_v3_modules_use_css_tokens_without_inline_hex_colors() -> None:
    modules_dir = REPO_ROOT / "apps" / "web" / "src" / "modules"
    style_hex = re.compile(r"(style=\{\{[^}]*#[0-9a-fA-F]{3,8}\b|bg-\[#[0-9a-fA-F]{3,8}\]|text-\[#[0-9a-fA-F]{3,8}\])")
    violations: list[str] = []
    for mod in ("landing", "auth", "showcase"):
        for path in (modules_dir / mod).rglob("*.tsx"):
            if "presentation" not in path.parts:
                continue
            text = path.read_text(encoding="utf-8", errors="ignore")
            if style_hex.search(text):
                violations.append(str(path.relative_to(REPO_ROOT)))
    assert violations == [], f"Hardcoded inline hex colors in v3 presentation modules: {violations}"
