# Calculator HTTP API

Run `npm ci` followed by `npm run dev`. The dev script compiles TypeScript and starts Express on port 8080. Restart it after edits.

## Check the two addition formats

Both requests should return `{"result":7}`. The query version sums all supplied values.

```sh
curl 'http://localhost:8080/add?a=2&b=3&c=2'
curl http://localhost:8080/add/3/4
```

## Compare Fibonacci implementations

Use a small identical input to compare the three paths in the [router](src/index.ts).

```sh
for path in fib fib/o2 fib/o; do
  echo "$path"
  curl -sS "http://localhost:8080/$path/10"
  echo
done
```

The routes call `getFib`, `getFibMatrixExp` and `getFibO` respectively. If results diverge, compare base cases in the [math helpers](src/lib/utils.ts) before testing larger inputs. For a separate factorial check, try `GET /fact/5`.
