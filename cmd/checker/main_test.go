package main

import "testing"

func TestClassify(t *testing.T) {
	cases := []struct {
		code int
		want bool
	}{
		{200, true},
		{201, true},
		{301, true},
		{399, true},
		{400, false},
		{404, false},
		{500, false},
		{0, false},
	}

	for _, c := range cases {
		if got := classify(c.code); got != c.want {
			t.Errorf("classify(%d) = %v; quería %v", c.code, got, c.want)
		}
	}
}
