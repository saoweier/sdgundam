"""Generate a numerical rules snapshot. No remote models, images or descriptions."""
import gzip,json,os,collections,urllib.request
from pathlib import Path
base=Path('test-visual/public-db')
base.mkdir(parents=True,exist_ok=True)
def read(key):
    cache=base/(key+'.json')
    if not cache.exists():
        with urllib.request.urlopen('https://data.sdgangda.com/'+key+'.json',timeout=30) as r:
            cache.write_bytes(r.read())
    return json.loads(cache.read_bytes())
units={u['mecha_id']:u for u in read('units')}
guns={w['weapon_id']:w for w in read('weapons')}
manifest=json.loads(gzip.decompress((Path(os.environ.get('ORBIT_WEB_DIST','../OrbitRush-Private/dist'))/'hangar.bin').read_bytes()))
cards={};weapons={};seen={};count=collections.Counter()
for card in manifest['rows']:
    code=card['code']
    u=units.get(card['id'])
    rank=card['rank']
    if u and u['model_id'].lower()==('mdrs\\'+code+'.mod'):
        rank=' CBAS'[u['mecha_level']]
        cards[card['id']]=[code,rank,'?- SRU'[u['mecha_quality']].strip()]+[u[k] for k in (
            'mecha_hp','attack','defense','search_distance','thrust_speed','maneuverability','gas_consumption','thrust_capacity','recharge')]
        for i,w in enumerate(card['gear'][:3]):
            if not w or w['id']!=u['weapon_code_'+str(i+1)]:continue
            g=guns.get(w['id'])
            if not g or g['weapon_type']!=w['type']:continue
            weapons[w['id']]=[round(g[k],4) if k=='attack_speed' else g[k] for k in ('weapon_type','bullet_speed','weapon_range','weapon_damage','ammo_quantity','ammo_recovery_speed','weapon_interval','down_1','down_2','attack_speed')]
    if code in manifest['names'] and code not in seen:
        count[rank]+=1
        seen[code]=card['id'] in cards
assert len(seen)==473
print('Playable',sum(seen.values()),'Local',len(seen)-sum(seen.values()),count,'Including forms',len(cards),'Weapons',len(weapons))
Path('reference-data.json').write_text(json.dumps(dict(cards=cards,weapons=weapons),separators=(',',':'))+'\n')
