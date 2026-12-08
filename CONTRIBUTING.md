# Contributing

What you build here is meant for the Omniport noticeboard, so think about a student opening a notice on their phone between classes.

## Setup

You need Python 3.10 or newer and Node 22.13 or newer (Node 24 is easiest).

The backend, in one terminal:

```sh
cd backend
python -m venv .venv
source .venv/bin/activate        # on Windows: .venv\Scripts\activate
pip install -e ".[dev]"
python manage.py migrate
python manage.py add_pdfs ../samples/*.pdf
python manage.py runserver
```

On Windows, PowerShell doesn't expand `*.pdf`: list the files one by one, or use Git Bash. To use the Django admin at <http://127.0.0.1:8000/admin/>, run `python manage.py createsuperuser` first.

The viewer's demo app, in another terminal:

```sh
cd viewer
npm ci
npm run dev
```

Then open <http://localhost:5173>. The demo gets its notices from the backend if it's running. Without the backend it shows the files in `samples/`, and search is turned off.

To work on the viewer alone, you don't need the backend at all.

## Checks

Run these before pushing. CI runs the same ones.

```sh
# in backend/
pytest
ruff check .
ruff format .

# in viewer/
npm test
npm run lint
npm run format
```

CI also runs the backend tests on Python 3.10 with Django 4.1, the versions Omniport uses, and builds the viewer for older browsers because Omniport still builds with webpack 4. If something only works on the newest versions, it won't work in Omniport.

## Test documents

Only two kinds of PDF can go into this repo:

- made-up ones, like those from `scripts/make_samples.py`
- notices that were already published to all students, on the noticeboard or the institute website

Never add no-dues forms, bhawan documents, grade sheets, or anything with a person's name, enrolment number, phone number or email address, even from your own documents. If you're not sure about a PDF, ask on the issue before adding it.

## Picking an issue

Comment on an open issue to ask for it, and wait to be assigned before starting. If the issue asks for a proposal, post your plan as a comment first and wait for a maintainer to agree.

## Pull requests

- One issue per pull request, from a branch in your fork. The pull request must close that issue (`Closes #12`), and you must be assigned to it.
- The title says what the pull request does, e.g. "Add a jump-to-page box to the toolbar". It becomes the commit message when merged, so leave out issue numbers and prefixes like `feat:`.
- If it isn't finished yet, open it as a draft.
- Add or update tests when you change behaviour: `backend/tests/` with pytest, `viewer/test/` with Vitest.
- Changes to the viewer or the demo need screenshots, before and after if you changed something that was already there, and a screen recording if it involves scrolling, zooming or anything that moves. Changes to the backend need the output of the command or API call you changed.

A bot comments a preview link on your pull request a few minutes after you open it. It's the demo app built from your branch with the sample notices (no backend), so check that your change shows up there.

You can use AI tools, but say which ones in the pull request, and be ready to explain your code.
