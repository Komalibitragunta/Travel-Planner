from fastapi import APIRouter
from app.schemas.budget_schema import Expense
from app.services.budget_service import set_budget, add_expense, get_budget_summary

router = APIRouter()

@router.post("/set-budget")
def set_trip_budget(amount: int):
    set_budget(amount)
    return {"message": "Budget initialized"}

@router.post("/add-expense")
def add_new_expense(expense: Expense):
    add_expense(expense.title, expense.amount, expense.category)
    return {"message": "Expense added"}

@router.get("/summary")
def budget_summary():
    return get_budget_summary()
