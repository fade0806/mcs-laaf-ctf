import os

from flask import abort, current_app, request, send_file

from CTFd.utils.decorators import authed_only
from CTFd.utils.user import get_current_team, get_current_user, is_admin

ALLOWED = {
    "image/png": "png",
    "image/jpeg": "jpg",
    "image/webp": "webp",
}
MAX_BYTES = 2 * 1024 * 1024


def _folder():
    path = os.path.join(current_app.config["UPLOAD_FOLDER"], "team-dps")
    os.makedirs(path, exist_ok=True)
    return path


def _path(team_id):
    folder = _folder()
    for name in os.listdir(folder):
        if name.startswith(f"{team_id}."):
            return os.path.join(folder, name)
    return None


def load(app):
    try:
        from CTFd.plugins import (
            register_admin_plugin_stylesheet,
            register_plugin_assets_directory,
        )

        register_plugin_assets_directory(app, base_path="/plugins/team_dp/assets/")
        register_admin_plugin_stylesheet("/plugins/team_dp/assets/admin.css")
    except Exception:
        pass

    @app.route("/teams/me/dp", methods=["POST"])
    @authed_only
    def upload_team_dp():
        team = get_current_team()
        user = get_current_user()
        if team is None:
            abort(400)
        if team.captain_id != user.id and not is_admin():
            abort(403)
        upload = request.files.get("dp")
        if upload is None or not upload.filename:
            abort(400)
        ext = ALLOWED.get(upload.mimetype)
        if ext is None and upload.filename and "." in upload.filename:
            ext = {"png": "png", "jpg": "jpg", "jpeg": "jpg", "webp": "webp"}.get(
                upload.filename.rsplit(".", 1)[-1].lower()
            )
        if ext is None:
            abort(400)
        data = upload.read(MAX_BYTES + 1)
        if not data or len(data) > MAX_BYTES:
            abort(400)
        old = _path(team.id)
        if old:
            os.remove(old)
        dest = os.path.join(_folder(), f"{team.id}.{ext}")
        with open(dest, "wb") as handle:
            handle.write(data)
        return {"success": True}

    @app.route("/teams/<int:team_id>/dp", methods=["GET"])
    def team_dp(team_id):
        path = _path(team_id)
        if not path:
            abort(404)
        return send_file(path)
