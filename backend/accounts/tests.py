import pytest

from .models import User


@pytest.mark.django_db
def test_default_user_is_proshop_with_restricted_flags():
    user = User.objects.create_user(username="alex", password="strong-password-123")

    assert user.role == User.Role.PRO_SHOP
    assert user.get_role_display() == "Proshop"
    assert user.is_senior_staff is False
    assert user.can_edit_sops() is False
    assert user.can_view_or_manage_crm() is False
    assert user.can_edit_tournaments() is False
    
@pytest.mark.django_db
def test_proshop_flag_grants_only_enabled_capability():
    user = User.objects.create_user(
        username="jordan",
        password="strong-password-123",
        role=User.Role.PRO_SHOP,
        is_senior_staff=True,
        can_manage_sops=True,
    )

    assert user.is_senior_staff is True
    assert user.can_edit_sops() is True
    assert user.can_view_or_manage_crm() is False
    assert user.can_edit_tournaments() is False    
