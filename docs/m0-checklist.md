# M0 - Team Kick-off Checklist

Status: **PENDING TEAM INFORMATION AND REPOSITORY CONFIRMATION**. No remote access or protection settings have been changed. Confirm whether this course repository will also be the official M0 team repository before applying these instructions.

## Official deliverables

- [ ] Form a team of 4-5 students and confirm their actual names and student IDs.
- [ ] Choose a team name.
- [ ] Select a real-world problem and obtain the required instructor approval.
- [ ] Assign Product/Spec owner, Tech lead, QA/Test lead, Security & DevOps lead, and Reviewer coverage; confirm how a four-person team covers five roles.
- [ ] Confirm one shared team repository and its URL.
- [ ] Add every member and the instructor as collaborators using their verified GitHub accounts; verify invitation acceptance.
- [ ] Protect main so changes require a Pull Request.
- [ ] Complete [problem-statement.md](problem-statement.md) using the official template and actual team evidence.
- [ ] Review the final problem statement for a specific user and concrete pain, then commit and push it through a feature branch and Pull Request.
- [ ] Submit the repository link on the LMS before Session 2; the student must perform the submission.

The lab and slides say M0 is due before Session 2; the template mentions the end of Session 1. Confirm any timing ambiguity with the instructor rather than silently changing the course requirement.

## Invite collaborators after repository confirmation

Open the selected repository, choose **Settings > Collaborators > Add people**, search for each verified username, and send the invitation. Check acceptance afterward. Follow the [official GitHub collaborator instructions](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/repository-access-and-collaboration/inviting-collaborators-to-a-personal-repository). Actual invitations require the repository owner's approval; none have been sent.

## Require Pull Requests for main

With repository admin access, open **Settings > Branches**, add a classic branch protection rule matching `main`, enable **Require a pull request before merging**, and save. Requiring at least one approving review can support the team's reviewer role, but the lab's mandatory requirement is requiring a Pull Request. See [GitHub's branch protection instructions](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/managing-a-branch-protection-rule). Confirm the repository and obtain approval before changing settings.

## Feature branches and review

Start from a clean working tree, fetch updates, and fast-forward main before creating a new feature branch:

```powershell
git fetch origin
git switch main
git merge --ff-only origin/main
git switch -c feature/describe-your-change
```

If local work or divergence prevents these steps, inspect it first and preserve the existing work. Review changes, run appropriate checks, stage only intended files, and use a descriptive English commit message. Push only after any applicable approval checkpoint.

Create a Pull Request with base `main` and compare set to the feature branch. Describe behavior, verification results, and remaining limitations. The reviewer inspects the diff and evidence and requests changes or approves. An authorized maintainer merges after the required review and checks. See GitHub's [Pull Request creation](https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/creating-a-pull-request) and [review instructions](https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/reviewing-proposed-changes-in-a-pull-request).

## Lab 01 remote handoff

Lab 01 work belongs on its feature branch. The student explicitly authorized completion and push on November 30, 2026. GitHub CLI was not found in the current shell; a supported authenticated API or the manual handoff below can be used for the Pull Request. Review the file list, commits, tests, and outstanding issues before running:

```powershell
git push -u origin feature/lab01-from-prompt-to-running-app
```

After approval and a successful push, open the [Lab 01 comparison page](https://github.com/thienln1512/Course4_ModernAISoftwareDeveloper/compare/main...feature/lab01-from-prompt-to-running-app?expand=1), confirm base `main` and the feature branch, and use this title:

```text
feat: complete Lab 01 - From Prompt to Running App
```

The final description must cover both applications, lab deliverables, actual tests, limitations, and remaining manual checks. Parts A-C now have implemented projects and recorded evidence, including a preserved initial vague result. Remaining manual work includes personal exit-ticket review and the M0 items above. Report the actual push and Pull Request result in the handoff; do not automatically merge.
