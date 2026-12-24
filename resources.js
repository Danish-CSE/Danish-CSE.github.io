// Add your own entries to this array. Use unique filenames and backticks for multiline content.
const resources = [
{type:'note',subject:'C Programming',title:'Introduction to C',description:'Program structure, variables and data types.',filename:'introduction-to-c.txt',content:`C is a compiled, general-purpose programming language.

A C program commonly begins execution in main().
#include <stdio.h> provides declarations for standard input/output functions.

Common types: int (integers), float and double (floating-point), char (characters).

Example:
int age = 20;
printf("%d", age);

Practice: Declare two integer variables and print their sum.`},
{type:'note',subject:'Python',title:'Python fundamentals',description:'Variables, conditions, loops and functions.',filename:'python-fundamentals.txt',content:`Python uses indentation to define blocks.

Variables: count = 5
Conditions: if count > 0:
    print(count)

Loops: for i in range(5):
    print(i)

Functions:
def square(n):
    return n * n

Practice: Write a function that returns the larger of two numbers.`},
{type:'note',subject:'DBMS',title:'Relational database basics',description:'Tables, keys and introductory SQL.',filename:'dbms-basics.txt',content:`A relational database stores data in tables made of rows and columns.
A primary key uniquely identifies each row.
A foreign key references a key in another table.

SQL examples:
SELECT * FROM students;
SELECT name FROM students WHERE marks >= 60;

Practice: Design a table for courses with a unique course ID.`},
{type:'lab',subject:'C Programming',title:'Factorial of a number',description:'Use a loop to compute factorial for integers 0–20.',filename:'factorial.c',content:`#include <stdio.h>
int main(void) {
    int n;
    unsigned long long result = 1;
    printf("Enter an integer from 0 to 20: ");
    if (scanf("%d", &n) != 1 || n < 0 || n > 20) {
        puts("Invalid input");
        return 1;
    }
    for (int i = 2; i <= n; i++) result *= i;
    printf("Factorial = %llu\\n", result);
    return 0;
}`},
{type:'lab',subject:'Python',title:'Check prime number',description:'Practice conditional statements and iteration.',filename:'prime.py',content:`from math import isqrt

def is_prime(n):
    if n < 2:
        return False
    return all(n % i != 0 for i in range(2, isqrt(n) + 1))

try:
    n = int(input("Enter an integer: "))
    print("Prime" if is_prime(n) else "Not prime")
except ValueError:
    print("Invalid integer")`},
{type:'lab',subject:'DBMS',title:'Create and query a student table',description:'Practice CREATE, INSERT and SELECT statements.',filename:'students.sql',content:`CREATE TABLE students (
    id INTEGER PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    marks INTEGER
);
INSERT INTO students VALUES (1, 'Asha', 85);
INSERT INTO students VALUES (2, 'Ravi', 72);
SELECT * FROM students;
SELECT name, marks FROM students WHERE marks >= 75;`}
];
