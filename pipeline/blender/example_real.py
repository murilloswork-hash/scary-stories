# Example of the realistic look: an old hallway and a night forest.  VERT=1 PCT=50 SAMP=16 OUT=/tmp/ python3 example_real.py
import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from lib import *; from human import human; from real import surface,sky_light; from scenes import mats
import os; O=os.environ.get('OUT','./')
# 1 interior: old hallway
def hall(new):
    reset(); world((.004,.005,.008),1)
    if new: sky_light('night',.12,(.6,.75,1)); fl=surface('planks',(.20,.11,.055),rough=.42,wet=.15); wa=surface('peeling',(.30,.34,.27)); ce=surface('cracked',(.35,.33,.28)); tr=surface('grain',(.14,.08,.045),rough=.5)
    else: fl=mat('f',(.22,.13,.07),.45,bump=.15,wood=True,bscale=6); wa=mat('w',(.30,.34,.27),.85,bump=.08,bscale=6,noise_col=(.24,.27,.21)); ce=mat('c',(.35,.33,.28),.9); tr=mat('t',(.14,.08,.045),.5)
    plane('f',(0,5,0),(2.4,12),fl); plane('c',(0,5,2.6),(2.4,12),ce); box('l',(-1.2,5,1.3),(.06,12,2.6),wa); box('r',(1.2,5,1.3),(.06,12,2.6),wa); box('b',(0,10.6,1.3),(2.4,.06,2.6),wa)
    for s in(-1,1):
        box('sk',(s*1.16,5,.09),(.03,12,.18),tr); box('rail',(s*1.16,5,.95),(.03,12,.06),tr)
        for y in(2.6,5.4,8.2): box('d',(s*1.15,y,1.02),(.05,.9,2.04),tr); box('fr',(s*1.145,y,2.08),(.08,1.1,.1),tr)
    light('POINT',(0,6.2,2.35),45,(1,.68,.36),.06); light('AREA',(0,-1,2.2),6,(.5,.65,1),1.2)
    human('woman_old','slump','gown',loc=(.15,8.6,0),hair='veil',top=(.5,.48,.42),head=(0,10,12))
    cam((-.25,-.6,1.45),(.05,8,1.25),62)
def woods():
    reset(); M=mats(); skygrad([(0,(.012,.017,.028)),(.12,(.02,.028,.045)),(.5,(.006,.009,.016))],1); sky_light('forest',.10,(.55,.7,1)); plane('g',(0,0,0),(200,200),M['ground'])
    forest((-14,14,9,36),70,7,13,M['pine'],avoid=lambda x,y: abs(x)<1.6)
    aim(light('SPOT',(5,24,9),26000,(.6,.74,1),.6,spot=.9),(0,8,0)); aim(light('AREA',(-9,-4,9),1500,(.5,.65,1),3),(2,12,3)); aim(light('SPOT',(-1.2,-1,1.2),420,(1,.8,.55),.05,spot=.45),(0,9,1.1))
    human('man_thin','still_wrong','long',loc=(0,9,0),top=(.05,.045,.04),head=(0,0,14),eyes='pale'); cam((0,-1.4,1.5),(0,9,1.7),70)
hall(True); render(O+'h_new.png'); woods(); render(O+'woods.png')
