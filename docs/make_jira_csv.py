import csv

# (epic, weeks, status, [stories])
plan = [
 ("Requirements and design", "1-4", "To Do", [
   ("Figma screen designs", "Done"), ("Use case, ER, DFD and component diagrams", "Done"),
   ("Finalise clause list for the three document types", "To Do"), ("Define the clause rule format", "To Do")]),
 ("Project setup", "1-2", "To Do", [
   ("Create project structure", "Done"), ("Create database schema and migrations", "Done"),
   ("Create GitHub repository and push code", "To Do"), ("Set up Jira board", "To Do")]),
 ("Authentication and user management", "5-7", "To Do", [
   ("Register and log in with hashed passwords and JWT", "To Do"), ("Role-based access for User, Lawyer, Admin", "To Do"),
   ("Admin can deactivate an account", "To Do")]),
 ("Interview and rule engine", "5-7", "To Do", [
   ("Build screens from Figma for the interview", "To Do"), ("Select clauses from answers", "To Do"),
   ("Live document preview", "To Do"), ("Unit tests for the rule engine", "To Do")]),
 ("Bilingual generation and version history", "9-10", "To Do", [
   ("Generate Nepali and English documents", "To Do"), ("Export to PDF", "To Do"), ("Save, view and restore versions", "To Do")]),
 ("AI template classifier", "11-13", "To Do", [
   ("Collect labelled example descriptions", "To Do"), ("Train and serve the classifier", "To Do"),
   ("User confirms recommendation, manual choice if confidence is low", "To Do")]),
 ("Template builder", "14-15", "To Do", [
   ("Lawyer can add and edit clause rules", "To Do"), ("Lawyer can retire a template", "To Do")]),
 ("Testing and evaluation", "16-18", "To Do", [
   ("Integration tests for assembled documents", "To Do"), ("Classifier accuracy, top-3 and macro F1", "To Do"),
   ("Usability testing with consent", "To Do")]),
 ("Final report and submission", "19-22", "To Do", [
   ("Write final report", "To Do"), ("Final review and submission", "To Do")]),
]

rows, n = [], 0
for epic, weeks, status, stories in plan:
    n += 1
    parent = n
    if all(s == "Done" for _, s in stories):
        status = "Done"
    rows.append([parent, "", "Epic", epic, status, f"weeks-{weeks}"])
    for title, s in stories:
        n += 1
        rows.append([n, parent, "Story", title, s, f"weeks-{weeks}"])

with open(__file__.replace("make_jira_csv.py", "jira-backlog.csv"), "w", newline="") as f:
    w = csv.writer(f)
    w.writerow(["Issue ID", "Parent", "Issue Type", "Summary", "Status", "Labels"])
    w.writerows(rows)
print(len(rows), "issues")
