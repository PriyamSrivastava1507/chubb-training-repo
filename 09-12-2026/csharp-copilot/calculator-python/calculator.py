"""Simple console calculator."""

from decimal import Decimal, InvalidOperation


OPERATIONS = {
    "+": lambda a, b: a + b,
    "-": lambda a, b: a - b,
    "*": lambda a, b: a * b,
    "/": lambda a, b: a / b,
}


def calculate(left: Decimal, operator: str, right: Decimal) -> Decimal:
    """Evaluate a binary arithmetic operation."""
    if operator not in OPERATIONS:
        raise ValueError(f"Unsupported operator: {operator}")
    if operator == "/" and right == 0:
        raise ZeroDivisionError("Cannot divide by zero.")
    return OPERATIONS[operator](left, right)


def format_number(value: Decimal) -> str:
    """Format a Decimal without unnecessary trailing zeros."""
    if value == 0:
        return "0"
    text = format(value.normalize(), "f")
    if "." in text:
        text = text.rstrip("0").rstrip(".")
    return text


def parse_number(prompt: str) -> Decimal | None:
    """Prompt the user for a number, returning None if they choose to quit."""
    while True:
        raw = input(prompt).strip()
        if raw.lower() in {"q", "quit", "exit"}:
            return None
        try:
            value = Decimal(raw)
            if not value.is_finite():
                raise InvalidOperation
            return value
        except InvalidOperation:
            print("Invalid number. Please try again (or type 'q' to quit).")


def parse_operator(prompt: str) -> str | None:
    """Prompt the user for a valid operator, returning None if they choose to quit."""
    while True:
        raw = input(prompt).strip()
        if raw.lower() in {"q", "quit", "exit"}:
            return None
        if raw in OPERATIONS:
            return raw
        print("Invalid operator. Choose one of: +, -, *, / (or type 'q' to quit).")


def main() -> None:
    print("Simple Console Calculator")
    print("Operations: +  -  *  /  (type 'q' at any prompt to quit)\n")

    try:
        while True:
            left = parse_number("Enter first number: ")
            if left is None:
                break

            operator = parse_operator("Enter operator (+, -, *, /): ")
            if operator is None:
                break

            right = parse_number("Enter second number: ")
            if right is None:
                break

            try:
                result = calculate(left, operator, right)
                print(
                    f"Result: {format_number(left)} {operator} {format_number(right)} = {format_number(result)}\n"
                )
            except ZeroDivisionError as exc:
                print(f"Error: {exc}\n")
    except (KeyboardInterrupt, EOFError):
        print()

    print("Goodbye!")


if __name__ == "__main__":
    main()
