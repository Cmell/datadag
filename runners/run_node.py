#!/usr/bin/env python3
import pandas as pd
print("runner: hello")
df = pd.DataFrame({"x":[1,2,3],"y":[2,4,9]})
print(df.describe())
