#!/usr/bin/env bash
set -eux

pushd ../fasthtml
ship-docs
popd
rm -rf docs && mkdir docs
cp -r ../fasthtml/_docs/* docs/
tools/sitemap.py
git add -A
git status

