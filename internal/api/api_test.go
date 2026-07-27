package api

import "testing"

func TestValidURL(t *testing.T) {
	cases := []struct {
		name string
		url  string
		want bool
	}{
		{"https simple", "https://example.com", true},
		{"http simple", "http://example.com", true},
		{"con path", "https://example.com/status", true},
		{"con puerto", "http://localhost:8080", true},
		{"sin esquema", "example.com", false},
		{"esquema raro", "ftp://example.com", false},
		{"vacío", "", false},
		{"solo texto", "chirimbolo", false},
		{"sin host", "https://", false},
	}

	for _, c := range cases {
		t.Run(c.name, func(t *testing.T) {
			got := validURL(c.url)
			if got != c.want {
				t.Errorf("validURL(%q) = %v; quería %v", c.url, got, c.want)
			}
		})
	}
}

func TestQueryIntClamp(t *testing.T) {
	// round2 redondea a 2 decimales; verificamos que no se pase.
	cases := []struct {
		in   float64
		want float64
	}{
		{99.999, 100},
		{33.333, 33.33},
		{100, 100},
		{0, 0},
		{55.555, 55.56},
	}

	for _, c := range cases {
		got := round2(c.in)
		if got != c.want {
			t.Errorf("round2(%v) = %v; quería %v", c.in, got, c.want)
		}
	}
}
