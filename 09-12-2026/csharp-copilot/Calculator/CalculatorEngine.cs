using System.Globalization;

namespace Calculator;

public class CalculatorEngine
{
    private decimal? _accumulator;
    private string? _pendingOperator;
    private bool _startNewEntry = true;

    public string Display { get; private set; } = "0";
    public string Expression { get; private set; } = "";

    public void InputDigit(string digit)
    {
        if (Display == "Error" || _startNewEntry)
        {
            Display = digit == "." ? "0." : digit;
            _startNewEntry = false;
            return;
        }

        if (digit == "." && Display.Contains('.')) return;
        if (Display == "0" && digit != ".") Display = digit;
        else if (Display.Length < 16) Display += digit;
    }

    public void SetOperator(string op)
    {
        if (Display == "Error") return;

        if (_pendingOperator != null && !_startNewEntry)
        {
            if (!Evaluate()) return;
        }
        else
        {
            _accumulator = Current;
        }

        _pendingOperator = op;
        Expression = $"{Format(_accumulator!.Value)} {op}";
        _startNewEntry = true;
    }

    public void Calculate()
    {
        if (_pendingOperator == null || Display == "Error") return;

        Expression = $"{Format(_accumulator!.Value)} {_pendingOperator} {Display} =";
        if (Evaluate())
        {
            _pendingOperator = null;
            _startNewEntry = true;
        }
    }

    public void Clear()
    {
        _accumulator = null;
        _pendingOperator = null;
        _startNewEntry = true;
        Display = "0";
        Expression = "";
    }

    public void ClearEntry()
    {
        Display = "0";
        _startNewEntry = true;
    }

    public void Backspace()
    {
        if (_startNewEntry || Display == "Error") return;
        Display = Display.Length > 1 ? Display[..^1] : "0";
        if (Display == "-") Display = "0";
    }

    public void Negate()
    {
        if (Display == "Error" || Display == "0") return;
        Display = Display.StartsWith('-') ? Display[1..] : "-" + Display;
    }

    public void Percent()
    {
        if (Display == "Error") return;
        Display = Format(Current / 100m);
        _startNewEntry = true;
    }

    private decimal Current => decimal.Parse(Display, CultureInfo.InvariantCulture);

    private bool Evaluate()
    {
        decimal left = _accumulator ?? 0;
        decimal right = Current;

        try
        {
            decimal result = _pendingOperator switch
            {
                "+" => left + right,
                "−" => left - right,
                "×" => left * right,
                "÷" => right == 0 ? throw new DivideByZeroException() : left / right,
                _ => right
            };
            _accumulator = result;
            Display = Format(result);
            return true;
        }
        catch (Exception ex) when (ex is DivideByZeroException or OverflowException)
        {
            Clear();
            Display = "Error";
            Expression = ex is DivideByZeroException ? "Cannot divide by zero" : "Overflow";
            return false;
        }
    }

    private static string Format(decimal value) =>
        Math.Round(value, 10).ToString("0.##########", CultureInfo.InvariantCulture);
}

