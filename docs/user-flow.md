# Nutritracker user flow

The diagram documents the implemented routes, feedback, persistence, and informational support.

```mermaid
flowchart TD
    Home[Home] --> BMI[BMI calculator]
    Home --> Calories[Calorie calculator]
    Home --> History[Calculation history]
    Home --> Learn[Health guide]
    Home --> FAQ[Searchable FAQ]
    Bot[Guide bot available globally] --> FAQ
    Bot --> Learn

    BMI --> BMIUnits[Choose metric or imperial]
    Calories --> CalUnits[Choose metric or imperial]
    BMIUnits --> Convert[BMI and calorie forms convert to canonical metric]
    CalUnits --> Convert
    Convert --> BMIForm[Enter measures and demographic details]
    Convert --> CalForm[Enter measures and activity]

    BMIForm --> BMIValid{BMI inputs valid?}
    BMIValid -- No --> BMIError[Show validation feedback]
    BMIError --> BMIForm
    BMIValid -- Yes --> BMIResult[Show BMI and adult screening category]
    BMIResult --> BMISave[Save calculation]
    BMIResult --> PrintBMI[Print result]

    CalForm --> MacroChoice[Choose example or custom macros]
    MacroChoice --> MacroValid{Custom percentages valid and total 100?}
    MacroValid -- No --> MacroError[Show validation feedback]
    MacroError --> MacroChoice
    MacroValid -- Yes --> CalValid{Measures and activity valid?}
    CalValid -- No --> CalError[Show validation feedback]
    CalError --> CalForm
    CalValid -- Yes --> CalResult[Show estimated calories, macro percentages and grams]
    CalResult --> CalSave[Save calculation and macro selection]
    CalResult --> PrintCal[Print result]

    BMISave --> OwnerKey[Get or issue random HTTP-only browser cookie]
    CalSave --> OwnerKey
    OwnerKey --> Store[(MongoDB: persist hashed owner key)]
    Store --> History[Calculation history]
    History --> OwnerKey
    History --> Search[Search, type/date filter and sort within this browser]
    Search --> Entries[Review matching saved results]
    Entries --> Export[Export visible results and macro data as CSV]
    Entries --> Edit[Edit inputs or macro percentages]
    Edit --> Recalculate[Validate, recalculate, retain original date]
    Recalculate --> History
    Entries --> Delete{Confirm deletion?}
    Delete -- Cancel --> Entries
    Delete -- Confirm --> Removed[Show success feedback]

    Learn --> Sources[Review sources and limitations]
    FAQ --> Learn
```

All calculation and macro validation happens on the server before a database write. The bot uses fixed local answer rules; it does not call an AI service or read saved calculations. Existing records without an owner key are hidden by the owner-scoped queries and are not automatically migrated.
