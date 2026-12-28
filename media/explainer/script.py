"""Narration. Each line: (caption, tag, pause_after_seconds). The caption is exactly what is spoken.
tag: which corner tag is up while the line is spoken (None = no tag)."""
P = 'Published'

# How the synthetic voice should say the author's words. Captions always show the spelling on the left.
SAY_NAME = {'Leonhard': 'Leonhard', 'the Pho.': 'the Foe.', 'Rosicrewship': 'Rosy crewship', 'the Ros.': 'the Roz.',
            'Kainic': 'Kaynick', 'B12': 'B twelve', 'Furanones': 'Few-ranones', 'taurine': 'tor-een'}

SCENES = [
 ('title', [
  ('The Layers of the Dread.', None, .5),
  ("This is Leonhard's conjecture.", None, 2.0)]),
 ('up', [
  ('Start on the sea floor, and look up.', None, .6),
  ('Red algae hang at the surface. That is where the food is.', None, .5),
  ('It is also where the poison is.', None, .8),
  ('Leonhard calls the makers the Apothecary. They are bacteria, living on the algae, and they are very good at chemistry.', None, .8),
  ('The poison falls in layers. Faint at the bottom. Fierce at the top.', None, .9),
  ('Most animals do the sensible thing. They go still, sink, and wait.', None, .5),
  ('Leonhard calls them the Pho.', None, .9),
  ('One animal starts to climb. Leonhard calls it the Neophyte.', None, 1.3)]),
 ('crew', [
  ('Here is the catch. The first poisons do not hurt the animal.', None, .6),
  ('They hurt the bacteria it inherits with its egg. Its crew.', None, .8),
  ('Lose the crew, and the body is an empty boat.', None, .9),
  ('So every layer is a problem the crew has to solve.', None, 1.3)]),
 ('loop', [
  ('The climb works like this. The body soaks up poison, while the crew feeds.', None, .6),
  ('When it gets too toxic, the crew boards the egg, and bails.', None, .6),
  ('Leonhard calls the egg the escape pod.', None, .8),
  ('Then it starts again, in a fresh body, one specialist wiser.', None, 1.4)]),
 ('far', [
  ('Layer one. Bromoform.', None, .6),
  ('Small bromine compounds, that drift a long way.', None, .6),
  ('Researchers have shown they attack the vitamin B12 machinery that microbes depend on.', P, .8),
  ('So the crew finds a recruit.', None, .5),
  ('Researchers have found bacteria that breathe compounds like these, and use B12 to do it.', P, .9),
  ('Some lineages stop here. They keep the trick, and go and do something else.', None, 1.4)]),
 ('near', [
  ('Layer two. Furanones.', None, .6),
  ('Researchers have shown that red algae make molecules which jam the signals bacteria use to talk to each other.', P, .7),
  ('The crew goes quiet. And a crew that cannot talk, cannot steer.', None, .8),
  ('The ones that get through learn to talk over the noise.', None, .8),
  ('Another lineage taps out.', None, 1.4)]),
 ('contact', [
  ('Layer three. Peroxide, and reactive bromine.', None, .6),
  ('This one burns any cell it touches. The body, too.', None, .7),
  ('Researchers have found that animals carry taurine, which soaks up reactive bromine.', P, .6),
  ('And animals use the very same reaction to stitch their collagen together.', P, .7),
  ("The enemy's weapon becomes scaffolding.", None, .8),
  ('Another lineage taps out, with a tougher body.', None, 1.4)]),
 ('bite', [
  ('Layer four. Kainic acid.', None, .6),
  ('Researchers have shown that red algae make it, and that it overdrives nerve cells.', P, .7),
  ('By now the climber keeps a memory of the route. Stay this far away, for this long. Then go up.', None, .7),
  ("The Apothecary's last weapon is aimed at that memory.", None, .9),
  ('One more lineage taps out.', None, 1.3)]),
 ('summit', [
  ('And one does not.', None, .7),
  ('It reaches the alga, attaches, and eats it.', None, .7),
  ('Leonhard calls it the Alchemist, and its crew the Rosicrewship.', None, .8),
  ('His point is that the animal did not do this. Its crew did, one specialist at a time.', None, .7),
  ('The poison became the meal.', None, 1.4)]),
 ('turn', [
  ('The Apothecary keeps throwing. The crew keeps catching.', None, .7),
  ('At some point, the poisoners run out of ideas.', None, .9),
  ('What comes out of the war is a crew that can handle chemicals it has never met, and a body rebuilt around them.', None, .8),
  ('Leonhard calls every lineage descended from the Alchemist the Ros.', None, .7),
  ('We are one of them.', None, 1.6)]),
 ('tree', [
  ('Pull back, and look at the whole mountain.', None, .6),
  ('Read this way, the animal family tree is a record of who got how far.', None, 1.0),
  ('Every layer is a chemical that has been measured.', None, .7),
  ("Leonhard's claim is the order the answers were assembled in, and who assembled them.", None, 1.5)]),
]
END_CARD = 6.8   # silent end card, music only
