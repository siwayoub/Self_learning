while True :
    year = int(input("please submit a year : "))

    if year % 4 == 0 :
        if year % 100 == 0 :
            if year % 400 == 0 : 
                print ("Leap")
            else : 
                print ("NO leap")
        else :
            print ("Leap")
    else : 
        print ("NO leap")