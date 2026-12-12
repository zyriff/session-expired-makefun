import*as f from'fs';let m='Your session has expired. Please log in again — your unsaved work has already moved on and is seeing other users now.'
f.writeFileSync('/output/entry.txt',m)
