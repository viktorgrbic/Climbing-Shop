package com.penjanje.backend.controller;

import com.penjanje.backend.JwtUtil;
import com.penjanje.backend.dto.impl.KorisnikDto;
import com.penjanje.backend.entity.impl.Korisnik;
import com.penjanje.backend.mapper.impl.KorisnikMapper;
import com.penjanje.backend.service.KorisnikService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    @Autowired
    private KorisnikService korisnikService;

    @Autowired
    private JwtUtil jwtUtil;

    private KorisnikMapper mapper = new KorisnikMapper();

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody KorisnikDto dto) {
        if (dto.getUsername() == null || dto.getUsername().isBlank()
                || dto.getPassword() == null || dto.getPassword().isBlank()) {
            return ResponseEntity.badRequest()
                .body(Map.of("error", "Korisnicko ime i lozinka su obavezni!"));
        }
        if (korisnikService.findByUsername(dto.getUsername()) != null) {
            return ResponseEntity.status(409)
                .body(Map.of("error", "Korisnicko ime je zauzeto!"));
        }

        // ID i uloga se ne prihvataju od klijenta
        dto.setKorisnikID(null);
        dto.setUloga("KORISNIK");
        Korisnik sacuvan = korisnikService.save(mapper.toEntity(dto));
        return ResponseEntity.status(201).body(mapper.toDto(sacuvan));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> request) {
        String username = request.get("username");
        String password = request.get("password");

        Korisnik korisnik = korisnikService.findByUsername(username);

        if (korisnik == null || !korisnikService.proveriLozinku(korisnik, password)) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Pogresno korisnicko ime ili lozinka!");
            return ResponseEntity.status(401).body(error);
        }

        String token = jwtUtil.generateToken(username);

        Map<String, Object> response = new HashMap<>();
        response.put("token", token);
        response.put("korisnikID", korisnik.getKorisnikID());
        response.put("username", korisnik.getUsername());
        response.put("ime", korisnik.getIme());
        response.put("uloga", korisnik.getUloga());
        response.put("adresa", korisnik.getAdresa());
        return ResponseEntity.ok(response);
    }
}