1\. Function name: daysOverdue(dueDate, today).

2\. Both parameters must be date strings in YYYY-MM-DD format.

3\. The function returns a non-negative integer.

4\. Return the number of complete calendar days after the due date.

5\. Return 0 when today equals the due date.

6\. Return 0 when today is before the due date.

7\. Calculate differences using UTC to avoid timezone issues.

8\. Reject invalid dates with a clear error.

9\. Example: daysOverdue("2026-01-01", "2026-01-06") returns 5.

10\. Example: daysOverdue("2026-01-10", "2026-01-05") returns 0.



