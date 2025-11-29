from django.db import models

class Account(models.Model):
    NATURE_CHOICES = [
        ("A", "Assets"),
        ("L", "Liabilities"),
        ("C", "Capital"),
        ("R", "Revenue"),
        ("E", "Expense"),
    ]

    accountcode = models.CharField(max_length=5, unique=True, editable=False)
    nameofaccount = models.CharField(max_length=255)
    natureofaccounts = models.CharField(max_length=1, choices=NATURE_CHOICES)

    def __str__(self):
        return self.nameofaccount

    def save(self, *args, **kwargs):
        if not self.accountcode:
            last_account = Account.objects.all().order_by('accountcode').last()
            if not last_account:
                self.accountcode = "01-01"
            else:
                last_code = last_account.accountcode
                main_code_str, sub_code_str = last_code.split('-')
                main_code = int(main_code_str)
                sub_code = int(sub_code_str)

                new_sub_code = sub_code + 1
                new_main_code = main_code

                if new_sub_code > 99:
                    new_sub_code = 1
                    new_main_code += 1

                if new_main_code > 99:
                    # Handle case where all 99*99 codes are used up
                    raise ValueError("Cannot generate new account code. All codes are used.")

                self.accountcode = f"{new_main_code:02d}-{new_sub_code:02d}"

        self.nameofaccount = self.nameofaccount.upper()
        super(Account, self).save(*args, **kwargs)