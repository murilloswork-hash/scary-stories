# builds short_shots.json for Never Take the Last Order
import json
IN=dict(tension=True)
OUTS=dict(outside=True,tension=True)
def sh(plates,x,dolly=.08,sway=4,push=.08,zoom=.04,off=None,lift=4,gain=1.45,**k):
    d=dict(plates=plates,move=dict(x=x,dolly=dolly,sway=sway),push=push,start_zoom=zoom,lift=lift,gain=gain); 
    if off: d['offset']=off
    d.update(k); return d
S={
 'hook':   sh(['hook'],14,.06,3,push=.08,zoom=.5,off=[0,-20],anim='tilt',anim_event='tilt',jolt=26,lift=5,gain=1.6,**OUTS),
 'face2':  sh(['window_b'],-20,.1,4,push=.14,zoom=.7,off=[202,-172],jolt=26,lift=3,gain=1.35,**IN),
 'ext':    sh(['ext'],-30,.1,4,push=.10,zoom=.05,lift=5,gain=1.6,**OUTS),
 'ext2':   sh(['ext'],22,.08,3,push=.10,zoom=.5,off=[-270,0],lift=5,gain=1.6,**OUTS),
 'note':   sh(['note'],-18,.08,3,push=.10,zoom=.08,lift=3,gain=1.25,**IN),
 'note2':  sh(['note'],14,.06,3,push=.12,zoom=.6,off=[0,300],lift=3,gain=1.25,tick=True,**IN),
 'counter':sh(['counter'],24,.1,4,push=.08,zoom=.08,off=[0,40],lift=3,gain=1.2,**IN),
 'counter2':sh(['counter'],-16,.08,4,push=.12,zoom=.7,off=[-120,-30],lift=3,gain=1.2,**IN),
 'lane':   sh(['lane_a','lane_b'],-30,.1,4,push=.12,zoom=.3,off=[150,-50],mode='crossfade',event='car',xfade=1.0,lift=12,gain=3.2,**OUTS),
 'lane2':  sh(['note'],20,.08,4,push=.14,zoom=.9,off=[0,-780],lift=3,gain=1.25,**IN),
 'lane2b': sh(['lane_b'],-34,.12,5,push=.16,zoom=.6,off=[190,-60],lift=12,gain=3.2,**OUTS),
 'lane2c': sh(['screen_a'],24,.1,4,push=.14,zoom=.2,off=[0,60],lift=2,gain=1.15,**IN),
 'lane3':  sh(['window_a'],30,.12,5,push=.18,zoom=.35,off=[-120,-40],lift=3,gain=1.3,**IN),
 'lane4':  sh(['lane_b','lane_off'],-34,.12,5,push=.18,zoom=.3,off=[120,-40],mode='flicker',rate=.3,lift=12,gain=3.2,**OUTS),
 'lane5':  sh(['lane_b','lane_c'],-24,.1,4,push=.12,zoom=.4,off=[170,-50],mode='crossfade',event='door',xfade=.6,jolt=22,lift=12,gain=3.2,**OUTS),
 'window': sh(['window_a'],-22,.1,4,push=.08,zoom=.05,lift=3,gain=1.3,**IN),
 'window2':sh(['window_a','window_b'],18,.08,4,shake=10,push=.10,zoom=.5,off=[178,-170],mode='crossfade',event='appear',xfade=.9,jolt=30,lift=3,gain=1.3,**IN),
 'face':   sh(['hook'],-14,.08,3,push=.10,zoom=.6,off=[0,0],anim='tilt',anim_event='tilt2',lift=5,gain=1.6,**OUTS),
 'screen': sh(['screen_a'],16,.08,3,push=.10,zoom=.05,lift=2,gain=1.15,**IN),
 'screen2':sh(['screen_a','screen_b'],-14,.08,3,push=.12,zoom=.35,off=[0,100],mode='crossfade',event='name',xfade=.6,jolt=24,lift=2,gain=1.15,**IN),
 'open':   sh(['window_c'],20,.1,5,push=.12,zoom=.3,off=[-150,-140],jolt=30,lift=3,gain=1.3,**IN),
}
json.dump(S,open('short_shots.json','w'),indent=1)
