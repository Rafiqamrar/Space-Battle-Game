.DEFAULT_GOAL := all
	
.PHONY: rapport

rapport:
	pdflatex rapport/rapport.tex
	evince rapport.pdf &

all: clean build

build:
	npx tsc -p tsconfig.json

eslint:
	npx eslint src test

test:
	NODE_OPTIONS="$$NODE_OPTIONS --experimental-vm-modules" npx jest -c jest.config.ts

run-terminal:
	node dist/src/terminal.js

run-web:
	cd web && npm run dev

run: run-terminal

watch:
	npx tsc -w -p tsconfig.json

clean:
	rm -f *~ src/*~ src/*/*~ test/*~ html/*~
	rm -rf dist/*
	rm -f data/*.sbuf

.PHONY: archive build clean eslint parcel test run run-terminal run-web watch
