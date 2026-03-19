# Example: prebuilt-plugin — compile workflow with a pre-built .plugin.wasm
# Assumes lib_sxt has been built (make -C ../lib_sxt build).
.PHONY: build clean

build:
	mkdir -p wasm
	bun cre-compile --plugin ../lib_sxt/dist/lib_sxt.plugin.wasm \
		index.ts \
		wasm/workflow.wasm

clean:
	rm -rf wasm
