# Test 1: daysOverdue Function Specification

1. The function must be named daysOverdue.

2. It must accept two inputs: dueDate and today.

3. Both inputs must represent valid calendar dates.

4. The function must calculate how many whole calendar days have passed since the due date.

5. If today is after the due date, return the number of overdue days.

6. If today is the same as the due date, return 0.

7. If today is before the due date, return 0.

8. The function must ignore the time of day and compare calendar dates in UTC.

9. The function must return a non-negative integer.

10. If either input contains an invalid date, the function must throw an error.