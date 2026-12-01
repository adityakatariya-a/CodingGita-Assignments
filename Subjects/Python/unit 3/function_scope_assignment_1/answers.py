# Section A 

# Q1

# def show_number():
#     number = 5
#     number = number + 1
#     print(number)

# show_number() #6
# show_number() #6

# Q2

# number = 100

# def show_number():
#     number = 50
#     print("Inside:", number)  # inside 50

# show_number()
# print("Outside:", number) # outside 100

# Q3

# college = "ABC College"

# def display():
#     print("Welcome to", college) #Welcome to the ABC College

# display()
# print(college) # ABC College

# Q4

# x = 10

# def demo():
#     print(x) # error will ocurred because x is declared after print 
#     x = 20

# demo()

# Q5

# x = 10

# def demo():
#     print(x) # 10
#     local_x = 20
#     print(local_x) #20

# demo()
# print(x) #10

# Q6

# score = 15

# def update_score():
#     global score
#     score = score + 5
#     print("Inside:", score) # inside 20

# update_score()
# print("Outside:", score) #outside 20

# Q7

# def first():
#     value = 10
#     print(value) 

# def second():
#     value = 25
#     print(value) 

# first()#10
# second()#25
# first() #10

# Q8

# if True:
#     message = "Python is easy"

# print(message) #Python is easy

# Q9

# for number in range(4):
#     pass

# print(number) # 3

# Q10

# number = 100

# for number in range(2, 5):
#     pass

# print(number) #4

# Q11

# for count in range(0):
#     pass

# print(count) #count is not defined

# Q12

# count = 1

# while count <= 4:
#     last_value = count * 2
#     count += 1

# print(last_value) #8

# Q13

# count = 5

# while count < 5:
#     result = count * 10

# print(result) #result is not defined

# Q14

# def calculate():
#     for number in range(3):
#         pass

#     print(number) #2

# calculate() 

#Q15

# def calculate():
#     result = 25
#     print(result) #25

# calculate()
# print(result) #referror result is not defined

# Q16

# def outer():
#     number = 40

#     def inner():
#         print(number) #40

#     inner()

# outer() 

# Q17

# value = 100

# def outer():
#     value = 50

#     def inner():
#         value = 20
#         print("Inner:", value) # inner 20

#     inner()
#     print("Outer:", value) #outer 50

# outer()
# print("Global:", value) #Global 100

# Q18

# def outer():
#     count = 5

#     def inner():
#         nonlocal count
#         count = count + 3
#         print("Inner:", count) #inner 8

#     inner()
#     print("Outer:", count) #outer 8

# outer()

# Section B

#Q19

# def greet_students():
#     student_name="Rahul"
#     print("Welcome to python",student_name)
# greet_students()
# greet_students()

# Q20

# def add(a, b):
#     print("Addition:", a + b)

# def subtract(a, b):
#     print("Subtraction:", a - b)

# def multiply(a, b):
#     print("Multiplication:", a * b)

# def divide(a, b):
#     if b != 0:
#         print("Division:", a / b)
#     else:
#         print("Cannot divide by zero")

# add(20, 10)
# subtract(20, 10)
# multiply(20, 10)
# divide(20, 10)

# Q21

# def display_result(name,marks):
#     student_name=name
#     student_marks=marks
#     percentage=(student_marks/100)*100

#     print(student_name)
#     print(student_marks)
#     print(percentage)
#     print("===============")

# display_result("Rahul",85)
# display_result("Rudra",85)
# display_result("Priya",98)

# Q22

# visitor_count=0
# def record_visit():
#     global visitor_count
#     visitor_count+=1
#     print(visitor_count)
# record_visit()
# record_visit()
# record_visit()
# record_visit()
# record_visit()

# print("Total Visitors",visitor_count)

# Q23

# total_amount = 0

# def add_item(price):
#     global total_amount
#     total_amount += price
#     print("Updated Total:", total_amount)

# add_item(100)
# add_item(200)
# add_item(150)
# add_item(300)

# print("Final Bill:", total_amount)

# Q24

# def celsius_to_fahrenheit(celsius):
#     fahrenheit = (celsius * 9/5) + 32
#     print(celsius, "°C =", fahrenheit, "°F")

# def fahrenheit_to_celsius(fahrenheit):
#     celsius = (fahrenheit - 32) * 5/9
#     print(fahrenheit, "°F =", celsius, "°C")

# celsius_to_fahrenheit(0)
# celsius_to_fahrenheit(25)
# celsius_to_fahrenheit(100)

# fahrenheit_to_celsius(32)
# fahrenheit_to_celsius(77)
# fahrenheit_to_celsius(212)

# Q25

# def find_largest(num1, num2, num3):
#     if num1 >= num2 and num1 >= num3:
#         largest = num1
#     elif num2 >= num1 and num2 >= num3:
#         largest = num2
#     else:
#         largest = num3
#     print("Largest number:", largest)

# find_largest(10, 25, 15)
# find_largest(50, 30, 40)
# find_largest(12, 85, 95)

# Q26

# def calculate_salary(basic_salary):
#     hra = basic_salary * 20 / 100
#     travel_allowance = basic_salary * 10 / 100
#     gross_salary = basic_salary + hra + travel_allowance

#     print("\n----- Employee Salary Summary -----")
#     print("Basic Salary      :", basic_salary)
#     print("HRA (20%)         :", hra)
#     print("Travel Allowance  :", travel_allowance)
#     print("-----------------------------------")
#     print("Gross Salary      :", gross_salary)
#     print("-----------------------------------")

# calculate_salary(20000)
# calculate_salary(30000)
# calculate_salary(50000)

# Q27

# attempt_count = 0

# def record_attempt():
#     global attempt_count

#     attempt_count = attempt_count + 1

#     print("Current Attempt:", attempt_count)

# record_attempt()
# record_attempt()
# record_attempt()
# record_attempt()

# print("Final Attempt Count:", attempt_count)

# Q28

# def login_system():
#     correct_username = "admin"
#     correct_password = "12345"

#     def check_credentials(entered_username, entered_password):
#         if entered_username == correct_username and entered_password == correct_password:
#             print("Login successful")
#         else:
#             print("Invalid username or password")

#     check_credentials("admin", "12345")
#     check_credentials("rahul", "12345")
#     check_credentials("admin", "wrongpass")

# login_system()

# Q29

# def bank_account():
#     balance = 5000

#     def show_balance():
#         print("Current Account Balance:", balance)

#     show_balance()
#     deposit_amount = 2000
#     balance = balance + deposit_amount
#     print("Deposited Amount:", deposit_amount)
#     show_balance()
# bank_account()

# Q30

# def bank_account():
#     balance = 5000

#     def deposit(amount):
#         nonlocal balance

#         balance = balance + amount
#         print("Deposited Amount:", amount)
#         print("Current Balance:", balance)

#     def withdraw(amount):
#         nonlocal balance

#         if amount <= balance:
#             balance = balance - amount
#             print("Withdrawn Amount:", amount)
#             print("Current Balance:", balance)
#         else:
#             print("Insufficient balance!")
#             print("Current Balance:", balance)

#     deposit(2000)
#     deposit(1500)
#     withdraw(1000)
#     withdraw(9000)
#     withdraw(500)
# bank_account()

# Q31

# def analyze_student(name, mark1, mark2, mark3):

#     def calculate_total():
#         total = mark1 + mark2 + mark3
#         print("Total Marks:", total)
#         return total

#     def calculate_average():
#         average = (mark1 + mark2 + mark3) / 3
#         print("Average Marks:", average)
#         return average

#     def display_report():
#         total = calculate_total()
#         average = calculate_average()
#         print("\n----- Student Performance Report -----")
#         print("Student Name:", name)
#         print("Total Marks:", total)
#         print("Average Marks:", average)
#         print("--------------------------------------")

#     display_report()

# analyze_student("Rahul", 85, 90, 95)
# analyze_student("Priya", 78, 88, 92)

# Q32

# def digital_wallet():
#     balance = 5000

#     def add_money(amount):
#         nonlocal balance

#         balance = balance + amount
#         print("\nMoney Added:", amount)
#         show_balance()

#     def spend_money(amount):
#         nonlocal balance

#         if amount <= balance:
#             balance = balance - amount
#             print("\nMoney Spent:", amount)
#         else:
#             print("\nInsufficient Balance!")

#         show_balance()

#     def show_balance():
#         print("Wallet Balance:", balance)

#     print("Initial Wallet Balance:")
#     show_balance()

#     add_money(2000)
#     add_money(1500)

#     spend_money(1000)
#     spend_money(9000)

# digital_wallet()

# Q33

# def electricity_bill(name, units):

#     def calculate_charge():
#         if units <= 100:
#             charge = units * 2
#         elif units <= 200:
#             charge = (100 * 2) + ((units - 100) * 3)
#         else:
#             charge = (100 * 2) + (100 * 3) + ((units - 200) * 5)

#         return charge

#     def calculate_surcharge():
#         surcharge = electricity_charge * 5 / 100
#         return surcharge

#     def display_bill():
#         print("\n------ Electricity Bill ------")
#         print("Customer Name:", name)
#         print("Units Consumed:", units)
#         print("Electricity Charge: ₹", electricity_charge)
#         print("Surcharge (5%): ₹", surcharge)
#         print("Final Bill: ₹", final_bill)
#         print("------------------------------")

#     electricity_charge = calculate_charge()
#     surcharge = calculate_surcharge()
#     final_bill = electricity_charge + surcharge
#     display_bill()

# electricity_bill("Rahul", 80)
# electricity_bill("Priya", 150)
# electricity_bill("Aman", 250)

# Q34

# def place_order(name, price1, price2, price3):

#     def calculate_subtotal():
#         subtotal = price1 + price2 + price3
#         return subtotal

#     def apply_discount():
#         if subtotal >= 1000:
#             discount = subtotal * 10 / 100
#         else:
#             discount = 0
#         return discount

#     def print_invoice():
#         print("\n--------- Order Invoice ---------")
#         print("Customer Name:", name)
#         print("Product 1 Price: ₹", price1)
#         print("Product 2 Price: ₹", price2)
#         print("Product 3 Price: ₹", price3)
#         print("---------------------------------")
#         print("Subtotal: ₹", subtotal)
#         print("Discount: ₹", discount)
#         print("Final Amount: ₹", final_amount)
#         print("---------------------------------")

#     subtotal = calculate_subtotal()
#     discount = apply_discount()
#     final_amount = subtotal - discount
#     print_invoice()


# place_order("Rahul", 400, 350, 300)
# place_order("Priya", 200, 250, 300)
# place_order("Aman", 600, 500, 400)

# Q35

# def attendance_tracker(name, total_classes, attended_classes):

#     def mark_attendance():
#         nonlocal attended_classes

#         attended_classes = attended_classes + 1
#         print("\nAttendance marked successfully!")

#     def calculate_percentage():
#         percentage = (attended_classes / total_classes) * 100
#         return percentage

#     def display_status():
#         percentage = calculate_percentage()

#         print("\n------ Student Attendance Report ------")
#         print("Student Name:", name)
#         print("Attended Classes:", attended_classes)
#         print("Total Classes:", total_classes)
#         print("Attendance Percentage:", percentage, "%")

#         if percentage >= 75:
#             print("Eligibility Status: Eligible")
#         else:
#             print("Eligibility Status: Not Eligible")

#         print("---------------------------------------")

#     display_status()
#     mark_attendance()
#     display_status()
#     mark_attendance()
#     display_status()

# attendance_tracker("Rahul", 20, 12)
# attendance_tracker("Priya", 20, 10)