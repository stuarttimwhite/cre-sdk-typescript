# lib_sxt distribution build — produces both .plugin.wasm and .rlib
# Run from the lib_sxt directory: make build
PLUGIN_SDK := ../../../cre-sdk-javy-plugin

.PHONY: build clean

build: dist/lib_sxt.plugin.wasm dist/lib_sxt.rlib

dist/lib_sxt.plugin.wasm: src/lib.rs Cargo.toml
	mkdir -p dist
	bun $(PLUGIN_SDK)/scripts/build-plugin.ts \
		--cre-exports ./ \
		-o dist/lib_sxt.plugin.wasm

dist/lib_sxt.rlib: src/lib.rs Cargo.toml
	mkdir -p dist
	bun $(PLUGIN_SDK)/scripts/build-rlib.ts \
		--cre-exports ./ \
		-o dist/lib_sxt.rlib

clean:
	rm -rf dist
