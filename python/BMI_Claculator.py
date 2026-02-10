weight = float(input("Enter your Weight Please in Kg : "))
height = float(input("enter your height please in Cm : "))

height_in_meter = height/100

bmi = weight/(height_in_meter*height_in_meter)

body_types = ["Underweight" , "Normal Weight" , "Slightly Overweight" , "Obese" , "Clinically Obese"]

if bmi < 18.5 :
    print (f"Your BMI is {bmi:.2f}, you are {body_types[0]}")
elif bmi > 18.5 and bmi < 25 :
    print (f"Your BMI is {bmi:.2f}, you are {body_types[2]}")
elif bmi > 25 and bmi < 30 : 
    print (f"Your BMI is {bmi:.2f}, you are {body_types[2]}")
elif bmi > 30 and bmi < 35 : 
    print (f"Your BMI is {bmi:.2f}, you are {body_types[3]}")
elif bmi > 35 : 
    print (f"Your BMI is {bmi:.2f}, you are {body_types[4]}")
