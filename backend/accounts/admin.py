from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin

from .models import User


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    list_display = (
        "username",
        "email",
        "role",
        "is_senior_staff",
        "can_manage_sops",
        "can_access_crm",
        "can_manage_tournaments",
        "is_active",
    )
    list_filter = (
        "role",
        "is_senior_staff",
        "can_manage_sops",
        "can_access_crm",
        "can_manage_tournaments",
        "is_active",
    )
    fieldsets = BaseUserAdmin.fieldsets + (
        (
            "Fraserglen Role & Access",
            {
                "fields": (
                    "role",
                    "is_senior_staff",
                    "can_manage_sops",
                    "can_access_crm",
                    "can_manage_tournaments",
                )
            },
        ),
    )
    add_fieldsets = BaseUserAdmin.add_fieldsets + (
        (
            "Fraserglen Role & Access",
            {
                "fields": (
                    "role",
                    "is_senior_staff",
                    "can_manage_sops",
                    "can_access_crm",
                    "can_manage_tournaments",
                )
            },
        ),
    )
