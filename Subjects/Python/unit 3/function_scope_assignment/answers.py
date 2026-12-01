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
