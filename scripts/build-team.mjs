// Merge clean team (name/role/code from site-content) with live photos + bios.
import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const home = fs.readFileSync(
    '/private/tmp/claude-501/-Users-ilker-Desktop-deniz-acw-istanbul/a41e2c5e-0873-4ccc-846b-ad87ddb092b8/scratchpad/home2.html',
    'utf8'
)
const content = JSON.parse(fs.readFileSync(path.join(root, 'src/content/site-content.json'), 'utf8'))

const secMatch = home.match(/<section class="personel"[\s\S]*?<\/section>/)
const sec = secMatch ? secMatch[0] : home
const re =
    /<li[^>]*>[\s\S]*?src="assets\/personel\/([^"]+)"[\s\S]*?<h3[^>]*>([\s\S]*?)<\/h3>[\s\S]*?<p[^>]*>([\s\S]*?)<\/p>/g

const strip = (s) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
const live = []
let m
while ((m = re.exec(sec))) {
    live.push({ photo: m[1], p: strip(m[3]) })
}

const team = content.team.map((member, i) => {
    const l = live[i]
    let bio = l ? l.p : ''
    // Remove leading "Kod Adı : <code>" prefix from the bio blurb.
    bio = bio.replace(/^Kod Ad[ıi]\s*:?\s*/i, '')
    if (member.code && bio.startsWith(member.code)) bio = bio.slice(member.code.length)
    bio = bio.replace(/^[\s:.-]+/, '').trim()
    const webp = l ? l.photo.replace(/\.(png|PNG|jpg|jpeg)$/i, '.webp') : null
    return {
        name: member.name,
        role: member.role,
        code: member.code,
        bio,
        photo: webp ? `/media/personel/${webp}` : null,
    }
})

fs.writeFileSync(path.join(root, 'src/content/team.json'), JSON.stringify(team, null, 2))
console.log(`Wrote ${team.length} team members. Sample:`)
console.log(team[0].name, '|', team[0].photo, '|', team[0].bio.slice(0, 60))
console.log('Photos present:', team.filter((t) => t.photo && fs.existsSync(path.join(root, 'public', t.photo))).length)
