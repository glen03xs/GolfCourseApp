from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    class Role(models.TextChoices):
        IT_ADMIN = "IT_ADMIN", "IT / Admin"
        MANAGER = "MANAGER", "Manager"
        PRO_SHOP = "PRO_SHOP", "Proshop"

    role = models.CharField(
        max_length=20,
        choices=Role.choices,
        default=Role.PRO_SHOP,
    )

    is_senior_staff = models.BooleanField(default=False)
    can_manage_sops = models.BooleanField(default=False)
    can_access_crm = models.BooleanField(default=False)
    can_manage_tournaments = models.BooleanField(default=False)

    @property
    def has_full_admin_access(self) -> bool:
        return self.is_superuser or self.role in {self.Role.IT_ADMIN, self.Role.MANAGER}

    def can_edit_sops(self) -> bool:
        return self.is_active and (self.has_full_admin_access or self.can_manage_sops)

    def can_view_or_manage_crm(self) -> bool:
        return self.is_active and (self.has_full_admin_access or self.can_access_crm)

    def can_edit_tournaments(self) -> bool:
        return self.is_active and (self.has_full_admin_access or self.can_manage_tournaments)

    def __str__(self) -> str:
        return f"{self.username} ({self.get_role_display()})"