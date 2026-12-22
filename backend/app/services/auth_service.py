from sqlalchemy.orm import Session
from fastapi import HTTPException, status
from app.repositories.user_repo import user_repo
from app.core.security import verify_password, get_password_hash, create_access_token, create_refresh_token
from app.models.user import Role, User
from app.schemas.user import UserCreate

def authenticate_user(db: Session, email: str, password: str):
    user = user_repo.get_by_email(db, email=email)
    if not user:
        return None
    if not verify_password(password, user.hashed_password):
        return None
    return user

def register_new_user(db: Session, user_in: UserCreate):
    existing = user_repo.get_by_email(db, email=user_in.email)
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email address already registered."
        )

    role_name = user_in.role_name or "Driver"
    role = user_repo.get_role_by_name(db, name=role_name)
    if not role:
        # Auto-create role if missing
        role = Role(name=role_name, description=f"{role_name} Role")
        db.add(role)
        db.commit()
        db.refresh(role)

    db_user = User(
        email=user_in.email,
        hashed_password=get_password_hash(user_in.password),
        full_name=user_in.full_name,
        phone=user_in.phone,
        role_id=role.id,
        is_active=True
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user
