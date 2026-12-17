.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1153 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1153 demo
grafico:
	./bin/ara1153 grafico > assets/grafico.svg
serve:
	./bin/ara1153 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1153 grafico > /tmp/ara1153-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1153-grafico-check.svg
	./bin/ara1153 demo > /dev/null
	./bin/ara1153 support exemplo/apoio.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
