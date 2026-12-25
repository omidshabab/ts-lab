import json

output = [
    {
        "id": 0,
        "t": "import CodeTabs from '@mdx/CodeTabs.astro';\nimport Callout from '@mdx/Callout.astro';\nimport Section from '@mdx/Section.astro';\nimport $count from '@mdx/$count-pg.mdx';"
    },
    {
        "id": 1,
        "t": "SQL Select"
    },
    {
        "id": 2,
        "t": "Drizzle می~maxzdarim BESTSQL-like راهFETCH data از دیتابیس‌ت،مونم-Type-safe and composable.\nIt natively supports mostly HER FEATURE query and FEATURE capability HER dialect FEATURE، and whatever it doesn't support yet, can be added by the user with the powerful [sql]([[0]]) operator."
    },
    {
        "id": 3,
        "t": "برای مثال‌های بعدی، فرض کنیم تو داری یک [[1]] table تعریف کن مثلاین:"
    },
    {
        "id": 4,
        "t": "بسیار select"
    },
    {
        "id": 5,
        "t": "Select همه rows از یک table شامل تمام columns:"
    },
    {
        "id": 6,
        "t": "ببینTYPE RESULT BR-ASAL defined table, شامل nullability columns."
    },
    {
        "id": 7,
        "t": "[[2]]\nDrizzle همیشه ستون‌ها را مشخصاً درClause [[4]] لیست می‌کنه جای [[5]].[[3]]\nاین برای تضمین ترتیب فیلدها در نتیجه‌جوئی مورد نیازه و به طور کلی خوب تلقی می‌شه."
    }
]

with open('/Users/omidshabab/Documents/github/ts-lab/output.json', 'w', encoding='utf-8') as f:
    json.dump(output, f, ensure_ascii=False, indent=2)

print('JSON created successfully')
print('Number of entries:', len(output))
for d in output:
    print('  id=%d, t_len=%d' % (d['id'], len(d['t'])))
"