"""Mux the finished picture with the whole stereo song and optional Chinese annotations."""
import json, subprocess
from pathlib import Path
root=Path(__file__).resolve().parent
def timestamp(s):
    ms=round(1000*s)
    return f'{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d},{ms%1000:03d}'
notes=json.loads((root/'notes.json').read_text(encoding='utf-8'))
subs=[]
end=0
for i,(a,b,title) in enumerate(notes,1):
    assert end<=a<b<=156.65 and title.strip(),(a,b,title)
    subs.append(f'{i}\n{timestamp(a)} --> {timestamp(b)}\n{title}\n\n')
    end=b
(root/'解梗.srt').write_text(''.join(subs),encoding='utf-8')
out=root/'Astra-Pdoom-1080p.mp4'
main=root/'review/reel-0-4700.mp4'
n=subprocess.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=nb_frames','-of','csv=p=0',str(main)],text=True)
assert int(n.strip())==4700,n
subprocess.run(['ffmpeg','-v','error','-y','-i',str(main),'-i',str(root/'assets/pdoom.mp3'),'-i',str(root/'解梗.srt'),
 '-map','0:v:0','-map','1:a:0','-map','2:s:0','-map_metadata','-1','-c:v','copy','-c:a','aac','-b:a','320k','-ar','48000',
 '-c:s','mov_text','-disposition:s:0','0','-metadata:s:s:0','language=zho','-metadata:s:s:0','handler_name=中文解梗 · 可选',
 '-metadata:s:a:0','language=eng','-metadata:s:a:0','handler_name=Original song',
 '-metadata','title=I’m Upping My P(doom)  /  The End of the Show',
 '-metadata','comment=Original animated short. Song asset from github.com/JohnHeibel/PDoomVideo. Fictional stage readings.',
 '-movflags','+faststart',str(out)],check=True)
from track_flags import commentary_off
commentary_off(out)
print(out, out.stat().st_size,'bytes',len(notes),'annotations')
