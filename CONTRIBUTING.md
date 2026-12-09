# Contributing

What you build here is meant for the Omniport noticeboard, so think about a student opening a notice on their phone between classes.

## Setup

You need Git, Python 3.10 or newer and Node 22.13 or newer (Node 24 is easiest). Check with `python --version` and `node --version`. On Linux and macOS the command may be `python3` instead of `python`; on Ubuntu you may also need `sudo apt install python3-venv`.

Fork the repo on GitHub, then clone your fork:

```sh
git clone https://github.com/<your-username>/mergefest-pdf-toolkit.git
cd mergefest-pdf-toolkit
git remote add upstream https://github.com/stutijain2006/mergefest-pdf-toolkit.git
```

### Backend

In one terminal:

```sh
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -e ".[dev]"
python manage.py migrate
python manage.py add_pdfs ../samples/*.pdf
python manage.py runserver
```

On Windows in PowerShell, two lines are different:

```powershell
.venv\Scripts\Activate.ps1
python manage.py add_pdfs (Get-ChildItem ..\samples\*.pdf).FullName
```

If PowerShell says running scripts is disabled, run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once and try again. In Command Prompt, activate with `.venv\Scripts\activate.bat`.

`add_pdfs` should list the five sample notices. One of them says "no text found": that's the scanned sample, and it's expected (see the issue about scanned notices). Open <http://127.0.0.1:8000/api/pdf/documents/> to check the API is working.

Activate the venv again whenever you open a new terminal in `backend/`. Your prompt shows `(.venv)` when it's active. To use the Django admin at <http://127.0.0.1:8000/admin/>, run `python manage.py createsuperuser` first.

### Viewer

The demo app, in another terminal:

```sh
cd viewer
npm ci
npm run dev
```

Then open <http://localhost:5173>. The demo gets its notices from the backend if it's running. Without the backend it shows the files in `samples/`, and search is turned off.

To work on the viewer alone, you don't need the backend at all.

To try it on your phone, connect the phone to the same Wi-Fi, run `npm run dev -- --host`, and open the Network address it prints (usually the one starting with 192.168). Search works there too if the backend is running.

## Checks

Run these before pushing. CI runs the same ones on your pull request.

```sh
# in backend/, with the venv active
pytest
ruff check .
ruff format .

# in viewer/
npm test
npm run lint
npm run format
```

`ruff format .` and `npm run format` fix the formatting of your files, so commit what they change. If you changed `models.py`, run `python manage.py makemigrations` and commit the new migration too.

CI also runs the backend tests on Python 3.10 with Django 4.1, the versions Omniport uses, and builds the viewer for older browsers because Omniport still builds with webpack 4. If something only works on the newest versions, it won't work in Omniport.

## Test documents

Only two kinds of PDF can go into this repo:

- made-up ones, like those from `scripts/make_samples.py`
- notices that were already published to all students, on the noticeboard or the institute website

Never add no-dues forms, bhawan documents, grade sheets, or anything with a person's name, enrolment number, phone number or email address, even from your own documents. If you're not sure about a PDF, ask on the issue before adding it.

## Picking an issue

Issues are labelled [easy](https://github.com/stutijain2006/mergefest-pdf-toolkit/labels/easy), [medium](https://github.com/stutijain2006/mergefest-pdf-toolkit/labels/medium) and [hard](https://github.com/stutijain2006/mergefest-pdf-toolkit/labels/hard). If this is your first time here, start with an easy one.

Comment on an open issue to ask for it, and wait to be assigned before starting. If the issue asks for a proposal, post your plan as a comment first and wait for a maintainer to agree.

Each issue ends with "Done when", what has to work before it's merged, and "Attach", what to put in the pull request to show it.

Start each issue on a new branch from an up-to-date `main`:

```sh
git checkout main
git pull upstream main
git checkout -b jump-to-page
```

## Pull requests

- One issue per pull request, from a branch in your fork. The pull request must close that issue (`Closes #12`), and you must be assigned to it.
- The title says what the pull request does, e.g. "Add a jump-to-page box to the toolbar". It becomes the commit message when merged, so leave out issue numbers and prefixes like `feat:`.
- If it isn't finished yet, open it as a draft.
- Add or update tests when you change behaviour: `backend/tests/` with pytest, `viewer/test/` with Vitest.
- Changes to the viewer or the demo need screenshots, before and after if you changed something that was already there, and a screen recording if it involves scrolling, zooming or anything that moves. Changes to the backend need the output of the command or API call you changed.

You can use AI tools, but say which ones in the pull request, and be ready to explain your code.
