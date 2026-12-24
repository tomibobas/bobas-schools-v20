BOBAS SCHOOLS WEBSITE (v20)
===========================

I am Olutomilola Bobas, and I built this website for Bobas
International Group of Schools in Ikere-Ekiti, Nigeria, the
school my grandparents founded. Bobas was established in
1992, and it is one school with three levels: nursery,
primary, and high school. This file is where I keep my
notes on how I put the site together, where I put things,
and where I go when I need to change something later. If I
am reading this months from now, or if someone else is
helping me with the site, this is the map I left for us.

WHAT I CHANGED IN v20
---------------------
I set the founding year to 1992 everywhere: Est. 1992 on
the homepage and in the footers, 34 years in the story
section and on the About stats, and established in 1992
in the history. I also fixed the levels everywhere. There
is no creche and no junior or senior secondary on the
site anymore. It is nursery, primary, and high school,
and the About stats now say 3 levels.

In the Academics dropdown I replaced the separate level
links with one item, Every stage, because they all land
on the same page anyway. It jumps to the levels section
on the Academics page, where I put a short description
and a gallery photo for nursery, primary, and high
school. I kept the More than the classroom section and
the record section as they were.

I made the eLibrary card light blue instead of navy, on
the homepage and on the Portals page. The link is still
not attached, so it still says Coming soon.

I rewrote the six donation descriptions so they say what
each gift is for, in plain words. Backpack Kits are
school supplies to help students have what they need for
their work. Uniforms are the blue Bobas uniforms, to help
build student and school pride. Laboratory Equipment
supports science learning while textbook updates are
worked out. Bedding helps students sleep more
comfortably. Clean Water and Health is pour in filters
for cleaner water, plus first aid kits students can take
home. Sporting Materials help students take part in
school and local competitions. I was careful with the
wording here. I do not want the site promising more than
I can be sure of, and I do not want it sounding like
begging either.

I added the fundraiser deadline at the top right of the
homepage needs section and at the top right of the Give
page: Deadline: 03-15. I made it the same font as the
rest of the site, just bigger, so people can actually
see it.

On phones and tablets I added a hamburger menu. The
three line button at the top right opens the full menu:
Home, About, Academics, Portals, Admissions, Contact,
search, and Give. On a laptop the menu still shows the
normal way across the top.

On the homepage I left the navy Bridge the gap side
exactly as it was, apart from Est. 1992. The photo side
now has arrow buttons, and I put 15 student photos from
the gallery in there so people can click through them or
swipe. The photos also rotate on their own. There are no
dots and no captions on the hero, the way I wanted it.

I also rewrote this README in my own voice, so it reads
like I wrote it, because I did.

WHAT I HAD ALREADY SETTLED BEFORE v20
-------------------------------------
The six needs are Backpack Kits ($75 to pack), Uniforms
($40), Laboratory Equipment ($50), Bedding ($25), Clean
Water and Health ($25), and Sporting Materials ($30).
The names are broad on purpose. I did not want the
donation page getting too specific, and I took the photo
off each card and tile, so they are icon only now.

One gift has a $200 maximum. I put that cap in
js/main.js as MAX_DONATION, and it covers packing a
need, the + steppers, the inside the backpack panel, and
the gift form. If something would take the total over
$200, the site stops it and explains why. Packing all
six at their listed amounts would be $245, so the last
one cannot be added until something is lowered or
removed. That is on purpose.

The Sponsor a Student section is commented out on the
Give page, and its search entry is commented out in
js/main.js. I took it out because singling out some
students could make other students feel unwanted or
unloved if they do not get something. sponsor.html is
still in my full folder, unlinked, in case I ever change
my mind. To bring it back I would remove the comment
wrapper around the sponsor section in give.html and
uncomment the sponsor search entry in js/main.js. For
the public upload I leave sponsor.html out completely,
so nobody can reach it by typing the address.

Check Results and CBT Tests are featured on the homepage
and at the top of the Portals page, opening in new tabs,
because the school asked me to make them easy to find.
The five portals, school, staff, student, parent, and
alumni, open on the school's existing website in new
tabs. I left the old portal pages as they are for now.

The donation progress bar is a normal clean bar. I tried
a bridge shaped bar and I did not like it, so it is gone
and I am not bringing it back. Raised and goal are still
$0 placeholders until I have real figures to put there.
The recent gift givers rows are examples, marked as
examples, until real gifts come in. PledgeStar is not
connected yet, so the gift form does not take money. I
do not connect any payment link until the setup is
confirmed properly.

My credit as web developer sits in the About page footer
only, with my email, tomibobas@gmail.com, for website
questions. I kept it there so it does not distract from
the school's message anywhere else.

HOW I ORGANISED THE FOLDER
--------------------------
  index.html        This is where I put the homepage:
                    the Bridge the gap hero with the 15
                    photos, our story, the founders, the
                    Already part of Bobas cards, admissions,
                    and Where a gift goes with the deadline.
  give.html         This is where I put Pack the
                    backpack: the progress bar, the six
                    need tiles, the backpack, the gift
                    form, and the recent gift givers. The
                    sponsor section sits here commented
                    out.
  sponsor.html      I kept this file unlinked. It is the
                    sponsor a student page I decided not
                    to show. I leave it out of the public
                    upload.
  about.html        This is where I put Built on the
                    Rock, the stats strip, and the tabs
                    for history, mission and vision,
                    prayer and anthem, management, and
                    achievements. My web developer credit
                    is in this page's footer.
  academics.html    This is where I put Learning at
                    Bobas, the three levels with their
                    photos, More than the classroom, and
                    the record section.
  portals.html      This is where I put Check Results,
                    CBT Tests, eLibrary, and the five
                    portal cards.
  admissions.html   This is where I put how to apply,
                    the requirements, and the fees step.
  contact.html      This is where I put the school
                    office details, the message form,
                    and the map area.
  gallery.html      This is where I put all 31 school
                    photos. Clicking one expands it.
  css/style.css     This is where I put all the styles.
                    My site colours are at the top.
  js/main.js        This is where I put everything
                    interactive: the nav and hamburger
                    menu, the hero photos, the About
                    tabs, the backpack and the $200 cap,
                    search, dropdown menus, and the
                    gallery lightbox.
  pictures/         This is where I put every photo on
                    the site, bbs0.jpg to bbs30 in their
                    different formats, plus logo.png, the
                    school crest, and woven-stripe.svg,
                    the colourful stripe.
  README.txt        This file. I leave it out of the
                    public upload too, because these are
                    my own notes.

Every page carries the same white navigation bar at the
top and the same white footer at the bottom. When I
change a nav or footer link, I change it in every page
file. I search all files for the words so I do not miss
one.

HOW I PREVIEW THE SITE
----------------------
I extract the zip fully first, because opening files from
inside the zip does not work properly. Then I open
index.html in my browser and click through the nav. I
keep the folder together, because every page looks for
css, js, and pictures beside it.

WHERE I GO TO EDIT THINGS
-------------------------
I marked the spots I am most likely to change with EDIT
HERE comments. In VS Code I press Ctrl+Shift+F, or
Cmd+Shift+F on a Mac, search for EDIT HERE, and I can
see them all.

  Homepage headline .... index.html, EDIT HERE: HOMEPAGE
                         HERO WORDING. Bridge the gap is
                         there. I do not change the navy
                         side unless I mean to.
  Hero photos .......... index.html, the hero-photo
                         figure. I put 15 photos there.
                         To swap one, I change its src to
                         another file in pictures and
                         update its alt words.
  Fundraiser deadline .. index.html and give.html. I put
                         Deadline: 03-15 at the top right
                         of both. I change both places.
  The six needs ........ js/main.js, EDIT HERE: THE SIX
                         NEEDS. Names, descriptions,
                         amounts, and icon colours live
                         there, and that list builds the
                         homepage cards and the Give
                         tiles, so I only edit it once.
  $200 maximum ......... js/main.js, MAX_DONATION.
  Donation goal ........ js/main.js, RAISED_AMOUNT and
                         GOAL_AMOUNT. I keep both at $0
                         until I have real figures.
  Recent gift givers ... give.html, EDIT HERE: RECENT
                         GIFT GIVERS. Example rows for
                         now.
  PledgeStar link ...... give.html, EDIT HERE:
                         PLEDGESTAR above the gift form.
                         I only paste a real link here
                         once the setup is confirmed.
  WhatsApp ............. The old number no longer
                         exists, so I left every green
                         WhatsApp button as a placeholder
                         with href="#". When the school
                         gives me a current number, I
                         search EDIT HERE for WhatsApp
                         and paste the real link in each
                         spot.
  Facebook ............. I connected it to
                         facebook.com/BobasSchool. It
                         opens in a new tab. I search
                         EDIT HERE for Facebook to
                         change it.
  Instagram ............ I connected it to
                         instagram.com/bobas.schools. It
                         opens in a new tab. I search
                         EDIT HERE for Instagram to
                         change it.
  Portal links ......... portals.html, EDIT HERE: PORTAL
                         LINKS, and EDIT HERE: SCHOOL
                         APPS for Results Checker, CBT,
                         and eLibrary. When eLibrary is
                         ready, that is where I attach
                         its link.
  Gallery photos ....... gallery.html, EDIT HERE:
                         GALLERY PHOTOS AND CAPTIONS.
                         Each figure is one photo plus
                         its caption. I copy a whole
                         figure block to add a photo.
  Site colours ......... css/style.css, EDIT HERE: SITE
                         COLOURS at the top.
  Hamburger menu ....... The button is in every page's
                         header, the styles are at the
                         end of css/style.css under v20,
                         and the open and close wiring is
                         at the end of js/main.js. It
                         shows at 1024px wide and below,
                         which covers phones and iPads.
  Sponsor page ......... Commented out in give.html and
                         js/main.js, with sponsor.html
                         kept unlinked. I explained
                         above how I would restore it,
                         and why I took it out.

HOW I UPLOAD IT
---------------
For the public site I use the clean upload pack, which
is this same folder without sponsor.html and without
this README. I keep the full zip as my backup.

1. I extract the clean pack fully.
2. I open my bobasschools repo folder in VS Code.
3. I copy everything from the extracted pack into it,
   all the .html pages, css, js, and pictures, and I
   choose Replace when asked. The homepage file is
   index.html, so GitHub Pages serves it first. If an
   old home.html is still in the repo, I delete it,
   because nothing links to it anymore.
4. In the Source Control panel I stage everything, write
   a commit message like Bobas website v20, commit, and
   sync or push.
5. I give GitHub Pages a minute, then I refresh the site
   and check it on my phone and on a computer.

My backup route is github.com/tomibobas/bobasschools,
Add file, Upload files, and I drag the extracted files
and folders in, not the zip, then commit.

One thing I remind myself: the repo is public so GitHub
Pages works, which means anyone can see the code. There
is nothing secret in here, and I never put passwords or
admin details in this folder.
