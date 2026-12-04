# Nutritracker user flow

This diagram documents the implemented primary workflows and their feedback paths.

```mermaid
flowchart TD
    Home[Home] --> BMI[BMI calculator]
    Home --> Calories[Calorie calculator]
    Home --> History[Calculation history]

    BMI --> BMIInput[Enter measurements]
    BMIInput --> BMIValid{Input valid?}
    BMIValid -- No --> BMIError[Show validation feedback]
    BMIError --> BMIInput
    BMIValid -- Yes --> BMIResult[Show BMI and category]
    BMIResult --> BMISave[Save calculation]

    Calories --> CalorieInput[Enter measurements and activity]
    CalorieInput --> CalorieValid{Input valid?}
    CalorieValid -- No --> CalorieError[Show validation feedback]
    CalorieError --> CalorieInput
    CalorieValid -- Yes --> CalorieResult[Show calories and macros]
    CalorieResult --> CalorieSave[Save calculation]

    BMISave --> History
    CalorieSave --> History
    History --> Filter[Filter by calculation type]
    Filter --> Entries[Review saved results]
    Entries --> Edit[Edit and recalculate]
    Edit --> History
    Entries --> Delete{Confirm deletion?}
    Delete -- Cancel --> Entries
    Delete -- Confirm --> Removed[Show success feedback]
    Entries --> Export[Download current filtered list as CSV]
```
