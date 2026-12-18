package com.penjanje.backend.service;
import com.penjanje.backend.entity.impl.*;
import com.penjanje.backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class PorudzbinaService {

    @Autowired
    private PorudzbinaRepository porudzbinaRepository;
    @Autowired
    private StavkaPorudzbineRepository stavkaPorudzbineRepository;
    @Autowired
    private RadnjaProizvodRepository radnjaProizvodRepository;

    public List<Porudzbina> getAll() {
        return porudzbinaRepository.findAll();
    }
    public Porudzbina getById(Long id) {
        return porudzbinaRepository.findById(id).orElse(null);
    }
    public Porudzbina save(Porudzbina porudzbina) {
        return porudzbinaRepository.save(porudzbina);
    }
    public void delete(Long id) {
        porudzbinaRepository.deleteById(id);
    }
    public List<Porudzbina> findByKorisnik(Korisnik korisnik) {
        return porudzbinaRepository.findByKorisnik(korisnik);
    }
    
    public Porudzbina saveWithStavke(Porudzbina porudzbina, List<StavkaPorudzbine> stavke) {
    for (StavkaPorudzbine stavka : stavke) {
        popuniIzBaze(stavka);
    }

    double ukupno = stavke.stream()
        .mapToDouble(s -> {
            double cena = s.getCenaPoJedinici();
            double popust = s.getPopust() != null ? s.getPopust() : 0;
            return (cena - (cena * popust / 100)) * s.getKolicina();
        })
        .sum();
    
    porudzbina.setUkupanIznos(ukupno);
    Porudzbina sacuvana = porudzbinaRepository.save(porudzbina);
    
    for (StavkaPorudzbine stavka : stavke) {
        stavka.setPorudzbina(sacuvana);
        stavkaPorudzbineRepository.save(stavka);
    }
    
    return sacuvana;
}

    // cena i popust se uzimaju iz baze, a ne od klijenta
    private void popuniIzBaze(StavkaPorudzbine stavka) {
        if (stavka.getKolicina() == null) {
            stavka.setKolicina(1);
        }
        if (stavka.getKolicina() < 1) {
            throw new IllegalArgumentException("Kolicina mora da bude bar 1.");
        }

        RadnjaProizvod rp = stavka.getRadnjaProizvod() == null ? null
            : radnjaProizvodRepository.findById(stavka.getRadnjaProizvod().getId()).orElse(null);
        if (rp == null || rp.getCena() == null) {
            throw new IllegalArgumentException("Proizvod nije dostupan u izabranoj radnji.");
        }

        stavka.setRb(null);
        stavka.setRadnjaProizvod(rp);
        stavka.setCenaPoJedinici(rp.getCena());
        stavka.setPopust(rp.getPopust());
    }
}