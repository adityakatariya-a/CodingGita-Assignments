# Part A — Output Guessing Questions =======================================================================================================



# Section 1 — Parameters, Arguments, and Basic Return Values ===============================================================================



# Q1. Function Call with Two Arguments -----------------------------------------------------------------------------------------------------

# def show_details(name, age):
#     print("Name:", name)
#     print("Age:", age)


# show_details("Riya", 19) # output=> Name: Riya
#                            #         Age: 19
# show_details("Aman", 20) # output=> Name: Aman
#                            #         Age: 20


# Q2. Returning a Value --------------------------------------------------------------------------------------------------------------------

# def calculate_sum(a, b):
#     return a + b

# answer = calculate_sum(12, 8)
# print("Answer:", answer)
# print(calculate_sum(5, 7))

# output=> Answer: 20
#          12


# Q3. Return Does Not Mean Print -------------------------------------------------------------------------------------------------------------

# def multiply(a, b):
#     result = a * b
#     return result


# multiply(4, 5)
# print("Function completed")

# output=> 20
#          Function completed


# Q4. Using a Returned Value in Another Calculation ------------------------------------------------------------------------------------------

# def square(number):
#     return number * number

# result = square(5)
# final_result = result + 10

# print(result)
# print(final_result)

# output=>
# 25
# 35


# Q5. Returning Multiple Values -------------------------------------------------------------------------------------------------------------

# def calculate(number):
#     return number + 5, number * 2

# first, second = calculate(10)

# print(first)
# print(second)
# print(first + second)

# output=>
# 15
# 20
# 35



# Section 2 — Returning Values and Reusing Them =============================================================================================



# Q6. Calling a Function More Than Once -----------------------------------------------------------------------------------------------------

# def get_price(price, quantity):
#     return price * quantity

# bill_1 = get_price(50, 3)
# bill_2 = get_price(20, 4)

# print("Bill 1:", bill_1)
# print("Bill 2:", bill_2)
# print("Total:", bill_1 + bill_2)

# output=>
# Bill 1: 150
# Bill 2: 80
# Total: 230


# Q7. Function Call Inside Another Function Call --------------------------------------------------------------------------------------------

# def add(a, b):
#     return a + b

# def double(number):
#     return number * 2

# answer = double(add(5, 3))
# print(answer)

# output=>
# 16


# Q8. Returning Two Calculated Values --------------------------------------------------------------------------------------------------------

# def rectangle(length, breadth):
#     area = length * breadth
#     perimeter = 2 * (length + breadth)
#     return area, perimeter

# a, p = rectangle(6, 4)

# print("Area:", a)
# print("Perimeter:", p)

# output=>
# Area: 24
# Perimeter: 20


# Q9. Using the Same Returned Value Twice ---------------------------------------------------------------------------------------------------

# def get_discount(price):
#     return price * 10 / 100

# discount = get_discount(500)
# final_price = 500 - discount

# print("Discount:", discount)
# print("Final price:", final_price)
# print("Double discount:", discount * 2)

# output=>
# Discount: 50.0
# Final price: 450.0
# Double discount: 100.0


# Q10. Difference Between Print and Return ---------------------------------------------------------------------------------------------------

# def first_function(number):
#     print(number * 2)

# def second_function(number):
#     return number * 2

# result_1 = first_function(6)
# result_2 = second_function(6)

# print("First result:", result_1)
# print("Second result:", result_2)

# output=>
# 12
# First result: None
# Second result: 12



# Section 3 — Default Arguments ===============================================================================================================



# Q11. Using a Default Argument ----------------------------------------------------------------------------------------------------------------

# def greet(name, message="Welcome"):
#     print(message, name)

# greet("Rohan")
# greet("Meera", "Good Morning")

# output=>
# Welcome Rohan
# Good Morning Meera


# Q12. Default Value Is Used Only When an Argument Is Not Supplied -------------------------------------------------------------------------

# def calculate_bill(units, rate=5):
#     return units * rate

# print(calculate_bill(10))
# print(calculate_bill(10, 8))
# print(calculate_bill(5))

# output=>
# 50
# 80
# 25


# Q13. Multiple Default Parameters -------------------------------------------------------------------------------------------------------------

# def calculate_salary(basic, bonus=1000, deduction=500):
#     return basic + bonus - deduction

# print(calculate_salary(20000))
# print(calculate_salary(20000, 3000))
# print(calculate_salary(20000, 3000, 1000))

# output=>
# 20500
# 22500
# 22000


# Q14. Default Parameter and Returned Value --------------------------------------------------------------------------------------------------

# def calculate_total(price, quantity=2):
#     total = price * quantity
#     return total

# amount = calculate_total(150)
# print(amount)

# amount = calculate_total(150, 4)
# print(amount)

# output=>
# 300
# 600


# Q15. Default Parameters with a String -----------------------------------------------------------------------------------------------------

# def make_message(name, course="Python", institute="ABC College"):
#     return name + " is learning " + course + " at " + institute

# print(make_message("Asha"))
# print(make_message("Kabir", "Java"))
# print(make_message("Neha", "C++", "XYZ Institute"))

# output=>
# Asha is learning Python at ABC College
# Kabir is learning Java at ABC College
# Neha is learning C++ at XYZ Institute



# Section 4 — Keyword Arguments ===============================================================================================================



# Q16. Passing Arguments by Keyword ----------------------------------------------------------------------------------------------------------

# def student(name, age, course):
#     print(name)
#     print(age)
#     print(course)

# student(age=18, course="B.Tech", name="Arjun")

# output=>
# Arjun
# 18
# B.Tech


# Q17. Keyword Arguments in a Different Order ------------------------------------------------------------------------------------------------

# def calculate(a, b, c):
#     return a + b * c

# print(calculate(c=4, a=2, b=3))
# print(calculate(b=5, c=2, a=10))

# output=>
# 14
# 20


# Q18. Keyword Arguments with Return Values -------------------------------------------------------------------------------------------------

# def calculate_amount(price, quantity, discount):
#     total = price * quantity
#     return total - discount

# amount = calculate_amount(discount=50, quantity=3, price=200)
# print("Payable amount:", amount)

# output=>
# Payable amount: 550



# Section 5 — Combining Positional, Keyword, and Default Arguments ===========================================================================



# Q19. Positional Arguments with a Default Parameter -----------------------------------------------------------------------------------------

# def order(item, quantity=1, price=100):
#     return quantity * price


# print(order("Pen"))
# print(order("Notebook", 3))
# print(order("Bag", 2, 500))

# output=>
# 100
# 300
# 1000


# Q20. Positional and Keyword Arguments Together --------------------------------------------------------------------------------------------

# def introduce(name, age, city):
#     print(name, "is", age, "years old and lives in", city)

# introduce("Rahul", city="Ahmedabad", age=19)

# output=>
# Rahul is 19 years old and lives in Ahmedabad



# Part B — Find and Correct the Mistakes ====================================================================================================



# Q21. Input Values Are Strings -------------------------------------------------------------------------------------------------------------

# def calculate_sum(a, b):
#     return a + b

# num_1 = int(input("Enter first number: "))
# num_2 = int(input("Enter second number: "))

# result = calculate_sum(num_1, num_2)
# print("Sum:", result)

# output=>
# enter first number: 10
# enter second number: 20
# Sum: 30


# Q22. Missing Function Argument ------------------------------------------------------------------------------------------------------------

# def calculate_total(price, quantity):
#     return price * quantity

# total = calculate_total(50,4)
# print("Total:", total)

# output=>
# Total: 200


# Q23. Returning a Value vs Displaying a Value -------------------------------------------------------------------------------------------------

# def calculate_square(number):
#     return number * number

# result = calculate_square(6)
# print("Square:", result)

# output=>
# Square: 36


# Q24. Wrong Default Argument Placement -----------------------------------------------------------------------------------------------------

# def calculate_price(price, quantity=1):
#     return price * quantity

# print(calculate_price(100))
# print(calculate_price(100, 3))

# output=>
# 100
# 300


# Q25. Incorrect Keyword Argument Name ------------------------------------------------------------------------------------------------------

# def calculate_total(price, quantity):
#     return price * quantity

# result = calculate_total(price=80, quantity=5)
# print("Total:", result)

# output=>
# Total: 400


# Q26. Positional Argument After a Keyword Argument ------------------------------------------------------------------------------------------

# def display_student(name, age, course):
#     print("Name:", name)
#     print("Age:", age)
#     print("Course:", course)

# display_student(name="Riya", age=19, course="B.Tech")

# output=>
# Name: Riya
# Age: 19
# Course: B.Tech


# Q27. Incorrect Default Value Calculation --------------------------------------------------------------------------------------------------

# def calculate_bill(amount, tax=5):
#     tax_amount = amount * tax / 100
#     return amount + tax_amount

# print("Bill:", calculate_bill(1000))

# output=>
# Bill: 1050.0


# Q28. Incorrect Order of Positional Arguments ----------------------------------------------------------------------------------------------

# def calculate_final_price(price, discount):
#     discount_amount = price * discount / 100
#     return price - discount_amount

# price = 1000
# discount = 10

# result = calculate_final_price(price, discount)
# print("Final price:", result)

# output=>
# Final price: 900.0


# Q29. Incorrectly Combining Default and Keyword Arguments ----------------------------------------------------------------------------------

# def calculate_delivery(amount, delivery_charge=40):
#     return amount + delivery_charge

# total = calculate_delivery(amount=500, delivery_charge=60)
# print("Final amount:", total)

# output=>
# Final amount: 560


# Q30. Multiple Returned Values Assigned Incorrectly ----------------------------------------------------------------------------------------

# def calculate_marks(mark_1, mark_2, mark_3):
#     total = mark_1 + mark_2 + mark_3
#     average = total / 3
#     return total, average

# total, average = calculate_marks(70, 80, 90)

# print("Total:", total)
# print("Average:", average)

# output=>
# Total: 240
# Average: 80.0



# Part C — Statement-Based Programming Questions ============================================================================================



# Section 1 — Parameters and Return Values ==================================================================================================



# Q31. Shopping Bill Calculator -------------------------------------------------------------------------------------------------------------

# def calculate_bill(price, quantity):
#     total_bill = price * quantity
#     return total_bill

# bill = calculate_bill(50, 3)
# print("Total bill:", bill)


# Q32. Convert Minutes into Hours and Minutes -----------------------------------------------------------------------------------------------

# def convert_time(total_minutes):
#     hours = total_minutes//60
#     minutes = total_minutes%60
#     return hours, minutes

# h,m = convert_time(135)
# print("Hours:", h)
# print("Minutes:", m)


# Q33. Calculate Total and Average Marks ----------------------------------------------------------------------------------------------------

# def calculate_marks(mark_1, mark_2, mark_3):
#     total = mark_1 + mark_2 + mark_3
#     average = total / 3

#     return total, average

# total_marks, average_marks = calculate_marks(70, 80, 90)

# print("Total Marks:", total_marks)
# print("Average Marks:", average_marks)


# Q34. Find the Final Price After Discount --------------------------------------------------------------------------------------------------

# def calculate_final_price(price, discount):
#     discount_amount = price * discount / 100
#     final_price = price - discount_amount

#     return discount_amount, final_price

# discount, final_price = calculate_final_price(1000, 10)

# print("Discount Amount:", discount)
# print("Final Price:", final_price)



# Section 2 — Default Arguments =======================================================================================================================



# Q35. Movie Ticket Booking ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------

# def calculate_ticket_price(number_of_tickets, price_per_ticket=200):
#     total_price = number_of_tickets * price_per_ticket

#     return total_price

# # Calling the function with default ticket price
# total = calculate_ticket_price(2)
# print("Total Ticket Price:", total)

# total = calculate_ticket_price(4)
# print("Total Ticket Price:", total)

# # Calling the function with a different ticket price
# total = calculate_ticket_price(3, 250)
# print("Total Ticket Price:", total)

# total = calculate_ticket_price(5, 150)
# print("Total Ticket Price:", total)


# Q36. Employee Salary Calculator -----------------------------------------------------------------------------------------------------------

# def calculate_salary(basic_salary, bonus=1500, deduction=500):
#     final_salary = basic_salary + bonus - deduction

#     return final_salary

# salary = calculate_salary(20000)
# print("Final Salary:", salary)

# salary = calculate_salary(25000, 3000)
# print("Final Salary:", salary)

# salary = calculate_salary(30000, 4000, 1000)
# print("Final Salary:", salary)



# Section 3 — Keyword Arguments and Combining Arguments =====================================================================================



# Q37. Student Profile ----------------------------------------------------------------------------------------------------------------------

# def display_profile(name, age, city, course):
#     print("--------- STUDENT PROFILE ---------")
#     print("Name   :", name)
#     print("Age    :", age)
#     print("City   :", city)
#     print("Course :", course)
#     print("-----------------------------------")

# display_profile(name="Riya", age=18, city="Ahmedabad", course="B.Tech")
# print()

# display_profile(city="Surat", course="BCA", name="Aman", age=20)
# print()

# display_profile(name="Neha", age=19, city="Vadodara", course="B.Sc")


# Q38. Mobile Recharge Calculator -----------------------------------------------------------------------------------------------------------

# def recharge_details(customer_name, amount, validity=28, data_per_day=1.5):
#     print("--------- RECHARGE DETAILS ---------")
#     print("Customer Name :", customer_name)
#     print("Recharge Amount : ₹", amount)
#     print("Validity :", validity, "days")
#     print("Data Per Day :", data_per_day, "GB")
#     print("------------------------------------")

# recharge_details("Rohan", 299)
# print()
# recharge_details("Priya", 399, 56)
# print()
# recharge_details("Aman", 199, data_per_day=2.0)
# print()
# recharge_details(amount=599, data_per_day=3.0,
#                  customer_name="Neha", validity=84)


# Q39. Online Order Summary -----------------------------------------------------------------------------------------------------------------

# def create_order(item_name, quantity, price_per_item=100, delivery_charge=40):
#     item_cost = quantity * price_per_item
#     final_amount = item_cost + delivery_charge

#     return item_cost, final_amount

# item_cost, final_amount = create_order("Pen", 5)

# print("Item Cost:", item_cost)
# print("Final Amount:", final_amount)
# print()

# item_cost, final_amount = create_order("Book", 2, 150)

# print("Item Cost:", item_cost)
# print("Final Amount:", final_amount)
# print()

# item_cost, final_amount = create_order("Bag", 1, price_per_item=800, delivery_charge=60)

# print("Item Cost:", item_cost)
# print("Final Amount:", final_amount)
# print()

# item_cost, final_amount = create_order(
#     delivery_charge=30,
#     item_name="Bottle",
#     quantity=3,
#     price_per_item=120
# )

# print("Item Cost:", item_cost)
# print("Final Amount:", final_amount)


# Q40. Calculate Course Fee -----------------------------------------------------------------------------------------------------------------

# def calculate_course_fee(course_name, base_fee, discount=10, registration_charge=500):
#     discount_amount = base_fee * discount / 100
#     fee_after_discount = base_fee - discount_amount
#     final_payable_fee = fee_after_discount + registration_charge

#     return discount_amount, final_payable_fee

# discount, payable_fee = calculate_course_fee("Python", 10000)

# print("Course:", "Python")
# print("Discount Amount:", discount)
# print("Final Payable Fee:", payable_fee)
# print()

# discount, payable_fee = calculate_course_fee("Java", 15000, discount=20)

# print("Course:", "Java")
# print("Discount Amount:", discount)
# print("Final Payable Fee:", payable_fee)
# print()

# discount, payable_fee = calculate_course_fee(
#     "Web Development", 20000,
#     discount=15,
#     registration_charge=1000
# )

# print("Course:", "Web Development")
# print("Discount Amount:", discount)
# print("Final Payable Fee:", payable_fee)
# print()

# discount, payable_fee = calculate_course_fee(
#     "Data Science", 25000,
#     discount=25,
#     registration_charge=1500
# )

# print("Course:", "Data Science")
# print("Discount Amount:", discount)
# print("Final Payable Fee:", payable_fee)