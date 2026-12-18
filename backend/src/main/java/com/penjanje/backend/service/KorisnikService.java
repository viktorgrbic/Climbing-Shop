package com.penjanje.backend.service;
import com.penjanje.backend.entity.impl.*;
import com.penjanje.backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class KorisnikService {

    @Autowired
    private KorisnikRepository korisnikRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public List<Korisnik> getAll() {
        return korisnikRepository.findAll();
    }

    public Korisnik getById(Long id) {
        return korisnikRepository.findById(id).orElse(null);
    }

    public Korisnik save(Korisnik korisnik) {
        String lozinka = korisnik.getPassword();
        if (lozinka != null && !lozinka.isBlank()) {
            korisnik.setPassword(passwordEncoder.encode(lozinka));
        } else if (korisnik.getKorisnikID() != null) {
            // izmena bez nove lozinke: zadrzava se postojeca
            Korisnik postojeci = getById(korisnik.getKorisnikID());
            korisnik.setPassword(postojeci == null ? null : postojeci.getPassword());
        }
        return korisnikRepository.save(korisnik);
    }

    public boolean proveriLozinku(Korisnik korisnik, String lozinka) {
        return lozinka != null && passwordEncoder.matches(lozinka, korisnik.getPassword());
    }

    public void delete(Long id) {
        korisnikRepository.deleteById(id);
    }

    public Korisnik findByUsername(String username) {
        return korisnikRepository.findByUsername(username);
    }
}