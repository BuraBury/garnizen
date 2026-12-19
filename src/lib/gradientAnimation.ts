// The server writes this function's source into the page, so it can only use what is declared inside it.
export function startGradientAnimation(canvas: HTMLCanvasElement, fragmentSource: string) {
    if (canvas.dataset.animated) return
    canvas.dataset.animated = 'true'

    const vertexSource = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'
    const maxPixelRatio = 1.5
    const resolutionScale = 0.5
    const longestStep = 50

    function createProgram(gl: WebGLRenderingContext) {
        const program = gl.createProgram()
        const sources = [
            [gl.VERTEX_SHADER, vertexSource],
            [gl.FRAGMENT_SHADER, fragmentSource],
        ] as const

        for (const [type, source] of sources) {
            const shader = gl.createShader(type)
            if (!shader) return null
            gl.shaderSource(shader, source)
            gl.compileShader(shader)
            gl.attachShader(program, shader)
            gl.deleteShader(shader)
        }

        gl.linkProgram(program)
        return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null
    }

    function createGradient(gl: WebGLRenderingContext) {
        const program = createProgram(gl)
        if (!program) return null

        gl.useProgram(program)

        const buffer = gl.createBuffer()
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
        const position = gl.getAttribLocation(program, 'p')
        gl.enableVertexAttribArray(position)
        gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

        const resolution = gl.getUniformLocation(program, 'resolution')
        const seconds = gl.getUniformLocation(program, 'seconds')

        return {
            resize(width: number, height: number) {
                gl.viewport(0, 0, width, height)
                gl.uniform2f(resolution, width, height)
            },
            draw(time: number) {
                gl.uniform1f(seconds, time)
                gl.drawArrays(gl.TRIANGLES, 0, 3)
            },
            dispose() {
                gl.deleteBuffer(buffer)
                gl.deleteProgram(program)
            },
        }
    }

    const gl = canvas.getContext('webgl', {
        antialias: false,
        alpha: false,
        failIfMajorPerformanceCaveat: true,
    })
    let gradient = gl && createGradient(gl)
    if (!gl || !gradient) {
        canvas.hidden = true
        return
    }

    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
    let seconds = Math.random() * 100
    let lastFrame = performance.now()
    let visible = true

    const resize = () => {
        const quality = Math.min(devicePixelRatio, maxPixelRatio) * resolutionScale
        canvas.width = Math.max(2, Math.trunc(canvas.clientWidth * quality))
        canvas.height = Math.max(2, Math.trunc(canvas.clientHeight * quality))
        gradient?.resize(canvas.width, canvas.height)
        gradient?.draw(seconds)
    }
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)

    const intersectionObserver = new IntersectionObserver((entries) => {
        visible = entries.at(-1)!.isIntersecting
    })
    intersectionObserver.observe(canvas)

    canvas.addEventListener('webglcontextlost', (event) => {
        // Without this the browser never restores the context.
        event.preventDefault()
        canvas.hidden = true
    })
    canvas.addEventListener('webglcontextrestored', () => {
        gradient = createGradient(gl)
        canvas.hidden = !gradient
        resize()
    })

    const stop = () => {
        resizeObserver.disconnect()
        intersectionObserver.disconnect()
        gradient?.dispose()
    }

    const animate = (milliseconds: number) => {
        if (!canvas.isConnected) return stop()
        if (visible && !reducedMotion.matches) {
            seconds += Math.min(milliseconds - lastFrame, longestStep) / 1000
            gradient?.draw(seconds)
        }
        lastFrame = milliseconds
        requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
}
