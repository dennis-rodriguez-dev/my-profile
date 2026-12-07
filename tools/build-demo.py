"""Builds play/index.html, the offline Seedtide demo, from the game page in the blockyard repo.

    python3 tools/build-demo.py /path/to/blockyard/resources/views/play.blade.php

What it changes:
- removes the Blade parts (@json, @vite, @verbatim, csrf) and the server boot script
- loads play/demo-boot.js instead (in-memory storage, db, player)
- pastes tools/demo-server.js at the end of the game's script block (pretend server, in memory)
- drops the account and log-out script (there is no account)
- uses the name Seedtide in visible text
Run it again whenever the game changes.
"""
import re, sys, pathlib

here = pathlib.Path(__file__).resolve().parent.parent
src = pathlib.Path(sys.argv[1]).read_text()

def cut(s, start, end, repl=''):
    a = s.index(start); b = s.index(end, a) + len(end)
    return s[:a] + repl + s[b:]

s = src
s = re.sub(r'<!-- ©.*?-->\n', '', s, count=1)
s = s.replace('<meta name="csrf-token" content="{{ csrf_token() }}">\n', '')
# the first <script> (server save, player, economy) becomes demo-boot.js
s = cut(s, '<script>\n// light or dark', "@vite('resources/js/claude-shim.js')\n", '<script src="demo-boot.js"></script>\n')
s = s.replace('@verbatim\n', '')
# end of the game block: paste the pretend server, then drop the account script
server = (here / 'tools' / 'demo-server.js').read_text()
end_game = "if(location.hostname==='127.0.0.1')window.__byEval=c=>eval(c); // for the browser tests on this computer only\n}\n</script>\n@endverbatim\n"
assert end_game in s, 'end of game block not found'
s = s.replace(end_game, server + "\n}\n</script>\n")
s = cut(s, "<script>\n// Your player name comes from your account.", "</script>\n", '<script src="demo-after.js"></script>\n')
# browser storage -> memory only
s = re.sub(r'\blocalStorage\b', 'demoStore', s)
# visible name
s = s.replace('<h1>Block<span>yard</span></h1><p>Build, break and hang out in a little block world.</p>', '<h1>Seed<span>tide</span></h1><p>Demo: play right here. Nothing is saved.</p>')
s = s.replace('Blockyard', 'Seedtide')
assert '@' + 'json' not in s and '{{' not in s, 'Blade left over'
(here / 'play' / 'index.html').write_text(s)
print('wrote play/index.html', len(s), 'bytes')
