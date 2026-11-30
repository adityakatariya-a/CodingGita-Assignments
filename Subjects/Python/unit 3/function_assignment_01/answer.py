# Section A — Basic Function Practice =====================================================



# Q1. Display a Welcome Message

# def display_welcome():
#     print("================================")
#     print("  Welcome to Python Programming ")
#     print("      Let's learn Functions!    ")
#     print("================================")
# display_welcome()
# display_welcome()
# display_welcome()



# Q2. Student Introduction Card

# def display_student_card(name, age, course):
#     print(f"+--------------------------------+")
#     print(f"|         STUDENT CARD           |")
#     print(f"+--------------------------------+")
#     print(f"| Name  : {name:<23}|")
#     print(f"| Age   : {age:<23}|")
#     print(f"| Course: {course:<23}|")
#     print(f"+--------------------------------+")
# display_student_card("Rahul", 18, "B.Tech")
# display_student_card("Priya", 19, "BCA")
# display_student_card("Aman", 20, "B.Sc")



# Q3. Square, Cube, and Double

# def calculate_square(number):
#     print(f"Square: {number**2}")

# def calculate_cube(number):
#     print(f"Cube: {number**3}")

# def calculate_double(number):
#     print(f"Double: {number*2}")

# calculate_square(2)
# calculate_cube(2)
# calculate_double(2)
# calculate_square(4)
# calculate_cube(4)
# calculate_double(4)
# calculate_square(5)
# calculate_cube(5)
# calculate_double(5)



# Q4. Simple Interest Calculator

# def calculate_simple_interest(principal, rate, time):
#     simple_interest = (principal*rate*time)/100
#     amount = simple_interest + principal
#     print(f"Principal: {principal}")
#     print(f"Rate: {rate}%")
#     print(f"Time: {time} years")
#     print(f"Simple Interest: {simple_interest}")
#     print(f"Amount: {amount}")
# calculate_simple_interest(5000, 5, 2)
# calculate_simple_interest(10000, 7, 3)
# calculate_simple_interest(2500, 4, 1)



# Q5. Even or Odd Checker

# def check_even_odd(number):
#     if number%2==0:
#         print(f"{number} is an Even number.")
#     else:
#         print(f"{number} is an Odd number.")
# check_even_odd(12)
# check_even_odd(7)
# check_even_odd(0)
# check_even_odd(-5)



# Section B — Parameters, Arguments, and Return Values ============================================



# Q6. Find the Larger Number

# def find_largest(number_1, number_2):
#     if number_1>=number_2:
#         print(f"Largest number: {number_1}")
#     else:
#         print(f"Largest number: {number_2}")
# find_largest(25, 40)
# find_largest(90, 15)
# find_largest(12, 12)
# find_largest(-5, -2)



# Q7. Temperature Converter

# def celsius_to_fahrenheit(celsius):
#     return (9 / 5) * celsius + 32

# def fahrenheit_to_celsius(fahrenheit):
#     return (5 / 9) * (fahrenheit - 32)

# # Celsius to Fahrenheit
# fahrenheit = celsius_to_fahrenheit(0)
# print(fahrenheit)
# fahrenheit = celsius_to_fahrenheit(25)
# print(fahrenheit)
# fahrenheit = celsius_to_fahrenheit(100)
# print(fahrenheit)

# # Fahrenheit to Celsius
# celsius = fahrenheit_to_celsius(32)
# print(celsius)
# celsius = fahrenheit_to_celsius(68)
# print(celsius)
# celsius = fahrenheit_to_celsius(98.6)
# print(celsius)



# Q8. Understand the Difference Between print() and return

# def calculate_sum_1(a, b):
#     print(a + b)

# def calculate_sum_2(a, b):
#     return a + b

# result1 = calculate_sum_1(10, 20)
# result2 = calculate_sum_2(10, 20)

# print("Result from first function:", result1)
# print("Result from second function:", result2)

# result1 = calculate_sum_1(5, 7)
# result2 = calculate_sum_2(5, 7)

# print("Result from first function:", result1)
# print("Result from second function:", result2)

# result1 = calculate_sum_1(100, 250)
# result2 = calculate_sum_2(100, 250)

# print("Result from first function:", result1)
# print("Result from second function:", result2)



# Q9. Total Marks and Percentage

# def calculate_result(mark_1, mark_2, mark_3, mark_4, mark_5):
#     total = mark_1 + mark_2 + mark_3 + mark_4 + mark_5
#     percentage = (total / 500) * 100
#     return total, percentage

# total, percentage = calculate_result(75, 80, 65, 90, 70)

# print("Total Marks:", total)
# print("Percentage:", percentage, "%")

# total, percentage = calculate_result(50, 60, 55, 65, 70)

# print("Total Marks:", total)
# print("Percentage:", percentage, "%")

# total, percentage = calculate_result(100, 95, 90, 85, 80)

# print("Total Marks:", total)
# print("Percentage:", percentage, "%")



# Q10. Rectangle Area and Perimeter

# def rectangle_details(length, breadth):
#     area = length * breadth
#     perimeter = 2 * (length + breadth)

#     return area, perimeter

# area, perimeter = rectangle_details(10, 5)

# print("Area:", area)
# print("Perimeter:", perimeter)

# area, perimeter = rectangle_details(8, 4)

# print("Area:", area)
# print("Perimeter:", perimeter)

# area, perimeter = rectangle_details(7, 7)

# print("Area:", area)
# print("Perimeter:", perimeter)



# Section C — Default and Keyword Arguments ===========================================



# Q11. Personalized Greeting

# def greet_user(name, message="Welcome to Python!"):
#     print("Hello",name+"!")
#     print(message)

# greet_user("Rahul", "Good Morning!")
# greet_user("Aman", message="Keep Learning!")
# greet_user("Priya")



# Q12. Electricity Bill Calculator

# def calculate_electricity_bill(units, rate=7):
#     bill = units*rate
#     return bill

# bill_1 = calculate_electricity_bill(100)
# bill_2 = calculate_electricity_bill(100, 8)
# bill_3 = calculate_electricity_bill(rate=6, units=100)

# print(bill_1)
# print(bill_2)
# print(bill_3)



# Q13. Employee Salary Calculator

# def calculate_salary(basic_salary, bonus=2000, deduction=500):
#     final_salary = basic_salary + bonus - deduction
#     print(final_salary)

# calculate_salary(25000)
# calculate_salary(25000, 3000)
# calculate_salary(25000, 3000, 1000)
# calculate_salary(basic_salary=25000, deduction=800, bonus=4000)
# calculate_salary(basic_salary=90000,deduction=4200)



# Section D — Applying Functions with Previously Learned Topics =====================================



# Q14. Number Digit Counter

# def count_digits(number):
#     import math
#     count = 0
#     # length = int(math.log10(number)+1)
#     # print(length)
#     for i in range(0,int(math.log10(number)+1)):
#         count+=1
#         number//10
#     return count

# # count_digits(4354)
# count = count_digits(34253)
# print("Total Digits:",count)



# Q15. Sum of Digits

# def sum_of_digits(number):
#     import math
#     sum = 0
#     for i in range(0,int(math.log10(number)+1)):
#         digit = number%10
#         sum+=digit
#         number//=10
#     return sum

# result = sum_of_digits(482)
# print("Sum of digits:", result)

# result = sum_of_digits(799)
# print("Sum of digits:", result)



# Q16. Reverse a Number

# def reverse_number(number):
    # import math
    # reverse = 0
    # for i in range(0,int(math.log10(number))+1):
    #     digit = number%10
    #     reverse = reverse*10+digit
    #     number//=10
    # return reverse

# result = reverse_number(4826)
# print("Reversed number:", result)

# result = reverse_number(78347843)
# print("Reversed number:", result)



# Q17. Palindrome Number Checker

# def is_palindrome(number):
#     import math
#     original = number
#     reverse = 0
#     for i in range(0,int(math.log10(number))+1):
#         digit = number%10
#         reverse = reverse*10+digit
#         number//=10
#     if original==reverse:
#         return True
#     else:
#         return False
    
# result = is_palindrome(121)
# print(result)

# result = is_palindrome(163478361)
# print(result)

# result = is_palindrome(12321)
# print(result)



# Q18. Prime Number Checker

# def is_prime(number):
#     multiples = 0
#     for i in range(2,number):
#         if number%i==0:
#             return False
#         break
#     return True

# result = is_prime(17)
# print(result)

# result = is_prime(2)
# print(result)

# result = is_prime(33)
# print(result)

# result = is_prime(34)
# print(result)



# Q19. Display Prime Numbers in a Range

# def display_primes(start, end):
#     primes=""
#     total = 0
#     for i in range(start,end+1):
#         for j in range(2,i):
#             if i%j==0:
#                 break
#         else:
#             primes+=str(i)+" "
#             total+=1
#     print("Prime numbers:",primes)
#     print("Total prime numbers:",total)

# display_primes(10, 30)

# display_primes(20,25)



# Q20. Student Result Report

# def display_student_report(name, mark_1, mark_2, mark_3):
#     total=mark_1+mark_2+mark_3
#     avg=total/3
#     if avg>=40:
#         result = "PASS"
#     else:
#         result = "FAIL"
#     print(f"==============================\n        STUDENT REPORT        \n==============================")
#     print(f"Name       : {name}\nSubject 1  : {mark_1}\nSubject 2  : {mark_2}\nSubject 3  : {mark_3}\n------------------------------")
#     print(f"Total      : {total} / 300\nPercentage : {avg:.2f}%\nResult     : {result}\n==============================")

# display_student_report("Rahul", 75, 80, 65)
# display_student_report("Priya", 84, 34, 54)