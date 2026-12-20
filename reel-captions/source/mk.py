import json
G=[("Modi ji,",[0.0,0.5],"aapko 10 saal pehle aana tha,",[0.9,1.7,2.0,2.1,2.5,2.8],3.25),
("aap 10 saal pehle",[3.3,3.7,4.5,4.7],"aate na,",[5.0,5.3],5.55),
("toh shayad mujhe",[5.6,6.4,6.6],"Bihar chhodkar",[6.8,7.2],7.55),
("Bombay nahi",[7.6,7.9],"aana padta,",[8.2,8.5],9.05),
("wahin padhta,",[9.1,9.6],"wahin kuch kar leta.",[10.0,10.3,10.5,10.7],11.45),
("shayad humara",[11.5,11.9],"pakka ghar",[12.4,13.2],13.35),
("banane ke liye",[13.4,13.8,13.95],"zameen nahi bikta,",[14.05,14.4,14.6],15.15),
("shayad meri maa ke",[15.2,15.7,15.9,16.2],"ilaaj ke liye,",[16.3,16.6,16.7],16.8),
("papa ko",[16.8,17.1],"Kolkata ke hospital",[17.3,17.8,18.0],18.4),
("ke itne",[18.4,18.6],"chakkar nahi lagane padte.",[18.8,19.2,19.4,19.8],20.1),
("aur shayad meri maa ko",[20.1,20.6,20.9,21.1,21.3],"subah 5 baje andhere mein",[21.5,21.7,22.0,22.3,22.6],22.8),
("toilet jaane ke liye",[22.8,23.2,23.5,23.6],"ghar se bahar",[23.8,25.0,25.1],25.5),
("nahi",[25.5],"nikalna padta.",[25.7,26.1],26.5),
("shayad mere ghar ka",[26.5,27.4,27.6,27.8],"chulha",[28.0],29.3),
("dhuein se nahi,",[29.3,29.7,29.9],"gas se jalta.",[30.1,30.4,30.6],31.0),
("shayad mere papa ki",[31.0,31.3,31.5,31.8],"kheti thodi behtar hoti.",[32.0,32.4,32.8,33.2],34.05),
("khaad aur sinchai ki",[34.1,34.5,34.6,35.0],"chinta thodi kam hoti.",[35.2,35.5,36.4,36.6],37.2),
("aur mere gaon ki sadak",[37.2,37.4,37.6,37.8,38.0],"woh bahut pehle ban jaati.",[38.3,39.1,39.4,39.7,39.9],40.8),
("agar ye sab",[40.8,41.1,41.2],"10 saal pehle hota na,",[41.4,41.6,41.8,42.1,42.4],43.6),
("toh shayad hum aaj",[43.6,44.1,44.5,45.1],"10 saal aage hote.",[45.2,45.4,45.7,45.9],46.5),
("aaj 5 trillion ki nahi",[46.5,47.0,47.4,47.7,47.9],"50 trillion ki baat kar rahe hote.",[48.1,48.3,48.9,49.0,49.3,49.5,49.6],50.1),
("toh Modi ji,",[50.1,50.3,50.6],"aap late toh aaye ho.",[50.7,50.9,51.2,51.3,51.5],52.1)]
out=[]
for a,ta,b,tb,e in G:
    wa,wb=a.split(),b.split(); assert len(wa)==len(ta) and len(wb)==len(tb),a
    out.append(dict(l1=list(zip(wa,ta)),l2=list(zip(wb,tb)),s=ta[0],e=e))
json.dump(out,open("caps.json","w"))
