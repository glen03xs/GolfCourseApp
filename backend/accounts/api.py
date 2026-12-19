from ninja import Router, Schema

router = Router()

class MeOut(Schema):
    id: int
    username: str
    email: str
    role: str
    is_senior_staff: bool
    can_manage_sops: bool
    can_access_crm: bool
    can_manage_tournaments: bool
    has_full_admin_access: bool
    
@router.get("/me", response=MeOut)
def get_me(request):
    user = request.auth or request.user
    if not getattr(user, "is_authenticated", False):
        return request.api.create_response(request, {"detail": "Unauthorized"}, status=401)
    return user