import pytest
from django.contrib.auth import get_user_model

from .models import User as AccountUser

User = get_user_model()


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

@pytest.mark.django_db
def test_get_me_requires_authentication(client):
    response = client.get("/api/users/me")
    assert response.status_code == 401


@pytest.mark.django_db
def test_get_me_returns_current_user_and_flags(client):
    user = User.objects.create_user(
        username="proshop_lead",
        email="lead@example.com",
        password="strong-password-123",
        role=AccountUser.Role.PRO_SHOP,
        is_senior_staff=True,
        can_manage_sops=True,
    )
    client.force_login(user)

    response = client.get("/api/users/me")

    assert response.status_code == 200
    data = response.json()
    assert data["username"] == "proshop_lead"
    assert data["email"] == "lead@example.com"
    assert data["role"] == AccountUser.Role.PRO_SHOP
    assert data["is_senior_staff"] is True
    assert data["can_manage_sops"] is True
    assert "has_full_admin_access" in data