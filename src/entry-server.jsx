import { StrictMode } from "react";
import { Writable } from "node:stream";
import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router-dom";

import App from "./App.jsx";

export function render(url) {
  return new Promise((resolve, reject) => {
    let html = "";
    const stream = new Writable({
      write(chunk, _encoding, callback) {
        html += chunk.toString();
        callback();
      },
    });

    stream.on("finish", () => resolve(html));
    stream.on("error", reject);

    const { pipe } = renderToPipeableStream(
      <StrictMode>
        <StaticRouter location={url}>
          <App prerender />
        </StaticRouter>
      </StrictMode>,
      {
        onAllReady() {
          pipe(stream);
        },
        onShellError(err) {
          reject(err);
        },
        onError(err) {
          console.error(`SSR error for ${url}:`, err);
        },
      }
    );
  });
}
