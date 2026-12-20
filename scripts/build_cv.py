"""Build the public CV with ReportLab and the installed design fonts.

Usage: python scripts/build_cv.py [--fonts PATH] [--output PATH]
The PDF is rendered and reviewed before copying it to public/documents.
"""
import argparse
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.pdfdoc import PDFString
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas
from reportlab.platypus import Paragraph

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument('--fonts', type=Path, default=Path.home() / '.codex/skills/canvas-design/canvas-fonts')
parser.add_argument('--output', type=Path, default=ROOT / 'output/pdf/CV-Manasse-Mukendi.pdf')
args = parser.parse_args()
for name, filename in (
    ('Body', 'InstrumentSans-Regular.ttf'),
    ('BodyBold', 'InstrumentSans-Bold.ttf'),
    ('Display', 'BricolageGrotesque-Bold.ttf'),
):
    pdfmetrics.registerFont(TTFont(name, str(args.fonts / filename)))
pdfmetrics.registerFontFamily('Body', normal='Body', bold='BodyBold')

args.output.parent.mkdir(parents=True, exist_ok=True)
c = Canvas(str(args.output), pagesize=A4, pageCompression=1)
c.setTitle('Manassé Mukendi | Consultant en marketing et communication digitale')
c.setAuthor('Manassé Mukendi')
c.setCreator('Manassé Mukendi')
c.setSubject('Curriculum vitae | Social Media Manager | Community Manager | Kinshasa')
c.setViewerPreference('DisplayDocTitle', 'true')
c._doc.Catalog.Lang = PDFString('fr-CD')

W, H = A4
M, R = 42, W - 42
GREEN, INK, PAPER = '#10392A', '#20382D', '#FCFAF5'
ORANGE, MUTED, LINE = '#FF963E', '#5E7066', '#D9E0D7'
SITE = 'https://www.manasse-mukendi.com/'
ASSETS = ROOT / 'public/images'
text_boxes = []
page_number = 1


def rect(x, y, w, h, fill):
    c.setFillColor(HexColor(fill))
    c.rect(x, H - y - h, w, h, fill=1, stroke=0)


def rule(x1, x2, y, color=LINE, weight=0.65):
    c.setStrokeColor(HexColor(color))
    c.setLineWidth(weight)
    c.line(x1, H - y, x2, H - y)


def text(value, x, baseline, size=10.5, font='Body', color=INK):
    c.setFillColor(HexColor(color))
    c.setFont(font, size)
    c.drawString(x, H - baseline, value)
    width = pdfmetrics.stringWidth(value, font, size)
    text_boxes.append((page_number, x, baseline - size, x + width, baseline + 3, value))
    return width


def para(value, x, top, width, size=10.5, leading=15.2, font='Body', color=INK):
    style = ParagraphStyle('CV', fontName=font, fontSize=size, leading=leading,
                           textColor=HexColor(color), spaceBefore=0, spaceAfter=0)
    p = Paragraph(escape(value), style)
    _, height = p.wrap(width, 900)
    p.drawOn(c, x, H - top - height)
    text_boxes.append((page_number, x, top, x + width, top + height, value))
    return top + height


def link(value, url, x, baseline, size=10.3, font='Body', color=GREEN):
    width = text(value, x, baseline, size, font, color)
    c.linkURL(url, (x, H - baseline - 3, x + width, H - baseline + size + 2))


def mark(x, y, size):
    c.setFillColor(HexColor(GREEN))
    c.roundRect(x - 5, H - y - size - 5, size + 10, size + 10, 6, fill=1, stroke=0)
    c.drawImage(str(ASSETS / 'brand/icon-mm.png'), x, H - y - size,
                width=size, height=size, mask='auto')


def heading(value, x, baseline, size=16):
    text(value, x, baseline, size, 'Display', GREEN)


def photo(x, y, width, height):
    # The original photograph is embedded without retouching.
    c.saveState()
    p = c.beginPath()
    p.roundRect(x, H - y - height, width, height, 5)
    c.clipPath(p, stroke=0)
    iw = height * 3443 / 3541
    c.drawImage(str(ASSETS / 'manasse-mukendi-portrait-2026-11.jpg'),
                x + (width - iw) / 2, H - y - height, width=iw, height=height)
    c.restoreState()


def footer(number):
    rule(M, R, 794)
    link('manasse-mukendi.com', SITE, M, 815, 9.4)
    text(f'{number} / 2', R - 23, 815, 9.2, color=MUTED)


def experience(company, role, dates, bullets, x, y, width):
    heading(company, x, y, 15)
    date_width = pdfmetrics.stringWidth(dates, 'Body', 9)
    text(dates, x + width - date_width, y - 1, 9, color=MUTED)
    bottom = para(role, x, y + 12, width, 10.5, 14.6, 'BodyBold', GREEN)
    top = bottom + 12
    for item in bullets:
        c.setFillColor(HexColor(GREEN))
        c.circle(x + 1.7, H - top - 7.8, 1.15, fill=1, stroke=0)
        top = para(item, x + 11, top, width - 11, 10.5, 15.2) + 6
    return top


rect(0, 0, W, H, PAPER)
mark(M, 34, 22)
text('Curriculum vitae', M + 31, 50, 10.2, color=MUTED)
text('Manassé', M - 3, 111, 56, 'Display', GREEN)
text('Mukendi', M - 3, 164, 56, 'Display', GREEN)
text('Consultant en marketing', M, 199, 16, 'BodyBold', GREEN)
text('et communication digitale', M, 220, 16, 'BodyBold', GREEN)
text('Social Media Manager / Community Manager', M, 244, 10.2, color=MUTED)
photo(402, 45, R - 402, 199)
rule(M, R, 270)
rule(M, M + 40, 270, ORANGE, 3)

MAIN_W, SIDE_X = 315, 393
heading('Expériences professionnelles', M, 303)
y = experience('Evantura', 'Responsable de la communication digitale',
    'Févr. 2026 - aujourd’hui', (
        'Définir et piloter la stratégie de contenu et la communication digitale de la marque.',
        'Animer les réseaux sociaux, coordonner les contenus et analyser les performances.',
    ), M, 339, MAIN_W)
rule(M, M + MAIN_W, y + 6)
y = experience('Zoom Tech', 'Responsable de la communication digitale',
    'Févr. 2026 - aujourd’hui', (
        'Élaborer la stratégie de contenu et gérer la communication digitale de l’entreprise.',
        'Promouvoir les services et projets, coordonner les contenus et suivre les performances.',
    ), M, y + 34, MAIN_W)
rule(M, M + MAIN_W, y + 6)
y = experience('Clinique Ruth', 'Community Manager freelance',
    '2024 - aujourd’hui', (
        'Gérer les réseaux sociaux, animer la communauté et modérer les interactions.',
        'Créer des contenus de sensibilisation à la santé et coordonner les campagnes digitales.',
    ), M, y + 34, MAIN_W)
assert y < 775, y

SIDE_W = R - SIDE_X
heading('Coordonnées', SIDE_X, 303, 14)
text('Kinshasa, RDC', SIDE_X, 331, 10.5)
link('+243 838 318 812', 'https://wa.me/243838318812', SIDE_X, 359, 10.5)
link('contact@manasse-mukendi.com', 'mailto:contact@manasse-mukendi.com', SIDE_X, 387, 9.1)
link('manasse-mukendi.com', SITE, SIDE_X, 415, 10.2)

heading('Profil', SIDE_X, 461, 14)
profile_bottom = para(
    'Depuis 2024, j’accompagne des entreprises, des institutions et des marques personnelles. '
    'Je structure leur communication, crée leurs contenus et pilote leurs réseaux sociaux, '
    'en partant de leur activité, de leurs publics et de leurs objectifs.',
    SIDE_X, 478, SIDE_W, 10.4, 15.4)
expertise_y = profile_bottom + 36
heading('Domaines d’intervention', SIDE_X, expertise_y, 12)
top = expertise_y + 17
for line in ('Stratégie de communication', 'Social Media Management', 'Création de contenus', 'Publicité digitale'):
    top = para(line, SIDE_X, top, SIDE_W, 10.3, 14.8) + 9
assert top < 777, top
footer(1)
c.showPage()
page_number = 2

rect(0, 0, W, H, PAPER)
text('Manassé Mukendi', M, 53, 18, 'Display', GREEN)
text('Consultant en marketing et communication digitale', M, 73, 10.4, color=MUTED)
mark(R - 28, 38, 28)
heading('Parcours et projets.', M, 114, 29)
rule(M, R, 136)
rule(M, M + 40, 136, ORANGE, 3)

COL, RIGHT_X = 235, 318
heading('Stages', M, 172)
heading('Afrika Connect', M, 205, 14)
text('2024 / 3 mois', M, 222, 9.3, color=MUTED)
top = para('Stage en communication digitale', M, 233, COL, 10.5, 14.7, 'BodyBold', GREEN)
top = para('Appui à la création de contenus et à la gestion des réseaux sociaux.', M, top + 9, COL, 10.5, 15.2)

afromadia_y = top + 32
heading('Afromadia / Made in Congo', M, afromadia_y, 13.5)
text('2024 / 3 mois', M, afromadia_y + 17, 9.3, color=MUTED)
top = para('Stage en community management', M, afromadia_y + 28, COL, 10.5, 14.7, 'BodyBold', GREEN)
top = para('Participation à la stratégie digitale de Madia, animation de la communauté et création de contenus interactifs et nutritionnels.',
           M, top + 9, COL, 10.5, 15.2)

education_y = top + 36
heading('Formations et certifications', M, education_y, 15)
top = education_y + 20
for name, detail in (
    ('Baccalauréat en électronique industrielle', 'I.T.P Ngaliema / 2024'),
    ('Social Media Marketing', 'HubSpot Academy'),
    ('Community Management & Chef de Projet Digital', 'Digital School RDC / 2024'),
    ('Marketing digital', 'Digital Ad Expert / 2024'),
):
    top = para(name, M, top, COL, 10.5, 14.3, 'BodyBold', GREEN)
    top = para(detail, M, top + 3, COL, 10, 14, color=MUTED) + 15
top = para('Formations complémentaires en Facebook Ads, création de contenu, Social Media Management, marketing digital et gestion de projets digitaux.',
           M, top + 3, COL, 9.9, 14.2, color=MUTED)
assert top < 776, top

heading('Missions sélectionnées', RIGHT_X, 172, 15)
top = 205
for company, detail in (
    ('Quantum Vertex', 'Contribution à la stratégie de communication digitale de l’entreprise et de son écosystème de solutions numériques.'),
    ('Esengo Tech', 'Conception d’une boutique en ligne et d’un espace privé de gestion de l’activité, avec l’appui de l’IA.'),
    ('SNEL SA', 'Conception complète d’une stratégie de communication digitale : publics, messages, canaux, plan d’action et indicateurs.'),
):
    heading(company, RIGHT_X, top, 14)
    top = para(detail, RIGHT_X, top + 13, COL, 10.5, 15.2) + 26

skills_y = top + 8
heading('Compétences et outils', RIGHT_X, skills_y, 15)
top = skills_y + 20
for name, detail in (
    ('Stratégie et contenus', 'Stratégie de communication, positionnement, copywriting, storytelling, visuels et vidéos.'),
    ('Social media et publicité', 'Réseaux sociaux, animation, veille, KPI, Meta Ads, ciblage et optimisation des campagnes.'),
    ('Outils et pilotage', 'Canva, Photoshop, Meta Business Suite et outils d’IA. Planification et suivi des livrables. Création de solutions web assistée par IA.'),
):
    top = para(name, RIGHT_X, top, COL, 10.7, 14.6, 'BodyBold', GREEN)
    top = para(detail, RIGHT_X, top + 6, COL, 10.2, 14.6) + 16
assert top < 784, top
footer(2)

for page, x0, y0, x1, y1, value in text_boxes:
    assert x0 >= 35 and x1 <= W - 35 and y0 >= 25 and y1 <= H - 18, (page, value, (x0, y0, x1, y1))
c.showPage()
c.save()
print(f'Created {args.output} (2 pages)')
