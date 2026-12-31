#!/bin/sh
# Runs a command without the variables that tie Git to one repository, such as
# GIT_DIR and GIT_INDEX_FILE. Git sets them for hooks, and they outrank the
# working directory, so a test that inherits them writes to the repository
# being committed to instead of its own. .lintstagedrc.json starts each test
# command through this script. .husky/pre-commit cannot clear them for every
# command: lint-staged needs GIT_INDEX_FILE, which names the files that
# `git commit -a` or `git commit <path>` commits.
for name in $(git rev-parse --local-env-vars); do
  unset "$name"
done
exec "$@"
