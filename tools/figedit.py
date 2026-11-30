import sys,re
def edit(path,pairs):
    s=open(path).read();miss=[]
    for tail,vis in pairs:
        i=s.find('`'+tail)
        if i<0: miss.append(tail);continue
        j=s.rfind('O(',0,i)
        s=s[:j+2]+vis+','+s[i:]
    open(path,'w').write(s)
    if miss: print('MISSING',miss)
