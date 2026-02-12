# Simple in-memory store (for demo / IEEE)
budget_store = {
    "total_budget": 0,
    "expenses": []
}

def set_budget(amount):
    budget_store["total_budget"] = amount
    budget_store["expenses"] = []

def add_expense(title, amount, category):
    budget_store["expenses"].append({
        "title": title,
        "amount": amount,
        "category": category
    })

def get_budget_summary():
    spent = sum(e["amount"] for e in budget_store["expenses"])
    remaining = budget_store["total_budget"] - spent

    return {
        "total_budget": budget_store["total_budget"],
        "spent": spent,
        "remaining": remaining,
        "expenses": budget_store["expenses"]
    }
