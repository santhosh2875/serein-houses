# SEREIN · Private houses in the hills

A site for a private list of five hill houses in cedar, stone and glass. The home page introduces the list and how a house is placed; each house has its own page with its story, size, altitude and price.

"Serein" is a demo brand. The houses, sizes, prices, phone and email are invented.

Plain HTML, CSS and JavaScript. No build step and no dependencies.

## Run it
```bash
python -m http.server 5185
```
Then open http://localhost:5185.

## Edit it
Everything you are likely to change is in `config.js`: the brand, the statement, the principles, the five houses and the steps.

## Media
`assets/houses/` holds three pictures per house, named after the house's `id`:
- `<id>-1`: the outside of the house (wide, 16:9)
- `<id>-2`: a room inside (wide, 16:9)
- `<id>-3`: one detail, such as a doorway (upright, 4:5)

## Files
```
index.html      the home page
house.html      the page for one house
styles.css      all styles
config.js       all the content
shared.js       code used by both pages
app.js          the home page
house.js        the house page
```
