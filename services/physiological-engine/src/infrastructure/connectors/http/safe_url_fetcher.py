import ipaddress
import socket
import urllib.error
import urllib.parse
import urllib.request


def fetch_safe_remote_payload(url: str) -> str:
    def _validate_target(target_url: str) -> None:
        parsed = urllib.parse.urlparse(target_url.strip())
        if parsed.scheme not in ("http", "https"):
            raise ValueError(f"Unsupported URL scheme: {parsed.scheme or 'empty'}")
        hostname = parsed.hostname
        if not hostname:
            raise ValueError("URL target blocked by SSRF policy: missing hostname")
        try:
            literal_ips = [ipaddress.ip_address(hostname.split("%")[0])]
        except ValueError:
            port = parsed.port or (443 if parsed.scheme == "https" else 80)
            try:
                infos = socket.getaddrinfo(hostname, port, type=socket.SOCK_STREAM)
            except socket.gaierror as exc:
                raise ValueError("URL target blocked by SSRF policy: DNS resolution failed") from exc
            if not infos:
                raise ValueError("URL target blocked by SSRF policy: no address resolved")
            literal_ips = [ipaddress.ip_address(info[4][0].split("%")[0]) for info in infos]
        for ip_obj in literal_ips:
            if (
                ip_obj.is_private
                or ip_obj.is_loopback
                or ip_obj.is_link_local
                or ip_obj.is_multicast
                or ip_obj.is_reserved
                or ip_obj.is_unspecified
            ):
                raise ValueError("URL target blocked by SSRF policy")

    class _SafeRedirectHandler(urllib.request.HTTPRedirectHandler):
        def redirect_request(
            self, req: urllib.request.Request, fp: object, code: int, msg: str, headers: object, newurl: str
        ) -> urllib.request.Request | None:
            resolved = urllib.parse.urljoin(req.full_url, newurl)
            _validate_target(resolved)
            return super().redirect_request(req, fp, code, msg, headers, resolved)  # type: ignore[arg-type]

    _validate_target(url)
    opener = urllib.request.build_opener(_SafeRedirectHandler())
    request = urllib.request.Request(url.strip(), headers={"User-Agent": "BioTwin-Connector/1.0"})
    try:
        with opener.open(request, timeout=10) as resp:
            data: bytes = resp.read(5_242_881)
    except urllib.error.URLError as exc:
        if isinstance(exc.reason, ValueError):
            raise exc.reason from exc
        raise ValueError(f"Remote URL fetch failed: {exc}") from exc

    if len(data) > 5_242_880:
        raise ValueError("Remote response exceeds 5 MB size limit")
    return data.decode("utf-8", errors="replace")
