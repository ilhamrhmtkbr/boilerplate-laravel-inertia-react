<?php

declare(strict_types=1);

namespace App\Domain\Examples\Services;

/**
 * ============================================================
 * CONTOH ILUSTRATIF — TransferDomainServiceExample
 * ============================================================
 * File ini TIDAK dipanggil dari controller/route manapun. Tujuannya
 * cuma referensi kapan Domain Service memang layak dibuat, sesuai
 * checklist section 9:
 *   1) business rule sungguhan     → cek saldo cukup sebelum transfer
 *   2) bukan milik 1 entity saja   → melibatkan DUA account sekaligus
 *   3) >1 domain concept           → Money (VO) + Account (Entity)
 *
 * Bandingkan dengan ChartOfAccountDomainService di prompt awal Anda:
 * itu HANYA create/update/delete forwarding — TIDAK memenuhi ketiga
 * syarat di atas, makanya dihapus dari generator utama.
 *
 * Kalau nanti Finance/Sales module Anda butuh domain service serupa
 * (mis. transfer antar BankAccount, kalkulasi pajak, credit limit
 * check), copy pola di bawah lalu adaptasi ke Entity/Repository yang
 * sebenarnya — jangan panggil file contoh ini dari kode produksi.
 */

/** Value Object — identity berbasis value + invariant (tidak boleh negatif). */
final class ExampleMoney
{
    private function __construct(public readonly int $amountInCents)
    {
        if ($amountInCents < 0) {
            throw new \InvalidArgumentException('Money amount cannot be negative.');
        }
    }

    public static function fromCents(int $amountInCents): self
    {
        return new self($amountInCents);
    }

    public function isGreaterThan(self $other): bool
    {
        return $this->amountInCents > $other->amountInCents;
    }

    public function subtract(self $other): self
    {
        return new self($this->amountInCents - $other->amountInCents);
    }

    public function add(self $other): self
    {
        return new self($this->amountInCents + $other->amountInCents);
    }
}

/** Domain exception — kosakata bisnis, bukan pesan generik. */
final class ExampleInsufficientBalanceException extends \DomainException
{
    public static function forAccount(int $accountId): self
    {
        return new self("Account #{$accountId} has insufficient balance for this transfer.");
    }
}

/**
 * Entity dengan behavior/invariant nyata — bandingkan dengan Entity
 * anemic di skeleton utama (yang memang belum punya rule, dan itu OK
 * karena rule-nya memang belum ada, bukan karena "lupa").
 */
final class ExampleAccount
{
    public function __construct(
        public readonly int $id,
        private ExampleMoney $balance,
    ) {}

    public function balance(): ExampleMoney
    {
        return $this->balance;
    }

    public function withdraw(ExampleMoney $amount): void
    {
        if ($amount->isGreaterThan($this->balance)) {
            throw ExampleInsufficientBalanceException::forAccount($this->id);
        }

        $this->balance = $this->balance->subtract($amount);
    }

    public function deposit(ExampleMoney $amount): void
    {
        $this->balance = $this->balance->add($amount);
    }
}

/** Repository interface — abstraction persistence milik Domain, bukan Infrastructure. */
interface ExampleAccountRepositoryInterface
{
    public function findOrFail(int $id): ExampleAccount;
    public function save(ExampleAccount $account): void;
}

/**
 * Domain Service — dipakai KARENA rule "transfer" melibatkan DUA
 * aggregate (source & destination account) sekaligus, sehingga tidak
 * natural ditaruh di salah satu Entity saja.
 */
final class TransferDomainServiceExample
{
    public function __construct(
        private readonly ExampleAccountRepositoryInterface $accounts,
    ) {}

    public function transfer(int $fromAccountId, int $toAccountId, ExampleMoney $amount): void
    {
        $from = $this->accounts->findOrFail($fromAccountId);
        $to   = $this->accounts->findOrFail($toAccountId);

        $from->withdraw($amount); // invariant dicek di sini, bukan di Service
        $to->deposit($amount);

        $this->accounts->save($from);
        $this->accounts->save($to);
    }
}
