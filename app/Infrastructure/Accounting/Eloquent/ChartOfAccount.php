<?php

declare(strict_types=1);

namespace App\Infrastructure\Accounting\Eloquent;

use Database\Factories\Accounting\ChartOfAccountFactory;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class ChartOfAccount extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'chart_of_accounts';

    protected $fillable = ['name'];

    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
        'deleted_at' => 'datetime',
    ];

    protected function createdAtFormatted(): Attribute
    {
        return Attribute::make(
            get: fn () => $this->created_at?->translatedFormat('l, d F Y H:i')
        );
    }

    protected function updatedAtFormatted(): Attribute
    {
        return Attribute::make(
            get: fn () => $this->updated_at?->translatedFormat('l, d F Y H:i')
        );
    }

    // Model tinggal di App\Infrastructure\..., bukan App\Models\..., jadi
    // konvensi auto-resolve factory Laravel tidak nemu — di-override manual
    // agar ChartOfAccount::factory() tetap jalan (dipakai FeatureTest).
    protected static function newFactory(): ChartOfAccountFactory
    {
        return ChartOfAccountFactory::new();
    }
}
