namespace Calculator;

public class CalculatorForm : Form
{
    private readonly CalculatorEngine _engine = new();
    private readonly Label _expressionLabel;
    private readonly Label _displayLabel;

    private static readonly Color Background = Color.FromArgb(32, 32, 32);
    private static readonly Color NumberColor = Color.FromArgb(59, 59, 59);
    private static readonly Color FunctionColor = Color.FromArgb(50, 50, 50);
    private static readonly Color AccentColor = Color.FromArgb(0, 120, 215);

    public CalculatorForm()
    {
        Text = "Calculator";
        ClientSize = new Size(340, 500);
        MinimumSize = new Size(300, 450);
        BackColor = Background;
        Font = new Font("Segoe UI", 14f);
        KeyPreview = true;

        _expressionLabel = new Label
        {
            Dock = DockStyle.Fill,
            ForeColor = Color.Silver,
            Font = new Font("Segoe UI", 11f),
            TextAlign = ContentAlignment.BottomRight,
        };

        _displayLabel = new Label
        {
            Dock = DockStyle.Fill,
            ForeColor = Color.White,
            Font = new Font("Segoe UI Semibold", 32f),
            TextAlign = ContentAlignment.MiddleRight,
            AutoEllipsis = true,
        };

        var layout = new TableLayoutPanel
        {
            Dock = DockStyle.Fill,
            ColumnCount = 4,
            RowCount = 7,
            Padding = new Padding(6),
        };
        for (int c = 0; c < 4; c++)
            layout.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 25f));
        layout.RowStyles.Add(new RowStyle(SizeType.Absolute, 30f));
        layout.RowStyles.Add(new RowStyle(SizeType.Absolute, 70f));
        for (int r = 0; r < 5; r++)
            layout.RowStyles.Add(new RowStyle(SizeType.Percent, 20f));

        layout.Controls.Add(_expressionLabel, 0, 0);
        layout.SetColumnSpan(_expressionLabel, 4);
        layout.Controls.Add(_displayLabel, 0, 1);
        layout.SetColumnSpan(_displayLabel, 4);

        string[,] keys =
        {
            { "C", "CE", "⌫", "÷" },
            { "7", "8", "9", "×" },
            { "4", "5", "6", "−" },
            { "1", "2", "3", "+" },
            { "±", "0", ".", "=" },
        };

        for (int r = 0; r < keys.GetLength(0); r++)
        for (int c = 0; c < keys.GetLength(1); c++)
            layout.Controls.Add(CreateButton(keys[r, c]), c, r + 2);

        // Percent is available via keyboard ('%') to keep the grid compact.
        Controls.Add(layout);
        UpdateDisplay();
    }

    private Button CreateButton(string key)
    {
        bool isDigit = char.IsDigit(key[0]) || key == ".";
        var button = new Button
        {
            Text = key,
            Dock = DockStyle.Fill,
            Margin = new Padding(3),
            FlatStyle = FlatStyle.Flat,
            ForeColor = Color.White,
            BackColor = key == "=" ? AccentColor : isDigit ? NumberColor : FunctionColor,
            TabStop = false,
        };
        button.FlatAppearance.BorderSize = 0;
        button.Click += (_, _) => HandleKey(key);
        return button;
    }

    private void HandleKey(string key)
    {
        switch (key)
        {
            case "C": _engine.Clear(); break;
            case "CE": _engine.ClearEntry(); break;
            case "⌫": _engine.Backspace(); break;
            case "±": _engine.Negate(); break;
            case "%": _engine.Percent(); break;
            case "=": _engine.Calculate(); break;
            case "+" or "−" or "×" or "÷": _engine.SetOperator(key); break;
            default: _engine.InputDigit(key); break;
        }
        UpdateDisplay();
    }

    private void UpdateDisplay()
    {
        _displayLabel.Text = _engine.Display;
        _expressionLabel.Text = _engine.Expression;
    }

    protected override bool ProcessCmdKey(ref Message msg, Keys keyData)
    {
        string? key = keyData switch
        {
            >= Keys.D0 and <= Keys.D9 => ((int)(keyData - Keys.D0)).ToString(),
            >= Keys.NumPad0 and <= Keys.NumPad9 => ((int)(keyData - Keys.NumPad0)).ToString(),
            Keys.Shift | Keys.D5 => "%",
            Keys.Shift | Keys.D8 or Keys.Multiply => "×",
            Keys.Shift | Keys.Oemplus or Keys.Add => "+",
            Keys.OemMinus or Keys.Subtract => "−",
            Keys.OemQuestion or Keys.Divide => "÷",
            Keys.OemPeriod or Keys.Decimal => ".",
            Keys.Enter or Keys.Oemplus => "=",
            Keys.Back => "⌫",
            Keys.Escape => "C",
            Keys.Delete => "CE",
            _ => null,
        };

        if (key == null) return base.ProcessCmdKey(ref msg, keyData);
        HandleKey(key);
        return true;
    }
}

